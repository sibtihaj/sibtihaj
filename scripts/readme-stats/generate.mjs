#!/usr/bin/env node
// Generates the light and dark GitHub activity cards used in README.md.
//
// Usage: GITHUB_TOKEN=... [GH_USER=sibtihaj] node scripts/readme-stats/generate.mjs <output-dir>
//
// GitHub reports work in private repositories as anonymous "contributions"
// (restrictedContributionsCount), not as commits, so the card labels the
// totals as contributions. Zero dependencies; needs Node 20+ for global fetch.

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const API = "https://api.github.com/graphql";

const token = process.env.GITHUB_TOKEN;
const login = process.env.GH_USER || "sibtihaj";
const outDir = process.argv[2];

if (!token) fail("GITHUB_TOKEN is not set.");
if (!outDir) fail("Usage: node scripts/readme-stats/generate.mjs <output-dir>");

function fail(message) {
  console.error(`readme-stats: ${message}`);
  process.exit(1);
}

async function graphql(query, variables) {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "readme-stats-generator",
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) fail(`GitHub API returned HTTP ${response.status}.`);
  const body = await response.json();
  if (body.errors?.length) fail(`GitHub API error: ${body.errors.map((e) => e.message).join("; ")}`);
  return body.data;
}

const PROFILE_QUERY = `
  query ($login: String!, $publicPrs: String!) {
    user(login: $login) {
      createdAt
      pullRequests { totalCount }
      repositories(ownerAffiliations: OWNER, privacy: PUBLIC) { totalCount }
    }
    publicPullRequests: search(query: $publicPrs, type: ISSUE) { issueCount }
  }
`;

const YEAR_QUERY = `
  query ($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        restrictedContributionsCount
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount } }
        }
      }
    }
  }
`;

// --- Data -----------------------------------------------------------------

async function fetchStats() {
  const profile = await graphql(PROFILE_QUERY, {
    login,
    publicPrs: `author:${login} type:pr is:public`,
  });
  if (!profile.user) fail(`User ${login} was not found.`);

  const created = new Date(profile.user.createdAt);
  const now = new Date();
  const days = new Map();
  let restricted = 0;

  // contributionsCollection spans at most one year, so walk calendar years.
  for (let year = created.getUTCFullYear(); year <= now.getUTCFullYear(); year++) {
    const from = year === created.getUTCFullYear() ? created : new Date(Date.UTC(year, 0, 1));
    const to = year === now.getUTCFullYear() ? now : new Date(Date.UTC(year, 11, 31, 23, 59, 59));
    const data = await graphql(YEAR_QUERY, { login, from: from.toISOString(), to: to.toISOString() });
    const collection = data.user.contributionsCollection;
    restricted += collection.restrictedContributionsCount;
    for (const week of collection.contributionCalendar.weeks) {
      for (const day of week.contributionDays) {
        if (day.date >= isoDate(from) && day.date <= isoDate(to)) days.set(day.date, day.contributionCount);
      }
    }
  }

  const calendar = [...days.entries()]
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const today = calendar.at(-1).date;
  // The caption total and the weekly bars share one 52-week window.
  const lastYear = calendar.slice(-52 * 7);

  const totalPrs = profile.user.pullRequests.totalCount;
  const publicPrs = profile.publicPullRequests.issueCount;

  return {
    login,
    since: isoDate(created),
    today,
    total: sum(calendar),
    lastYear: sum(lastYear),
    restricted,
    ...streaks(calendar),
    pullRequests: totalPrs,
    // The token decides which PRs are visible; say so on the card.
    pullRequestsIncludePrivate: totalPrs > publicPrs,
    publicRepos: profile.user.repositories.totalCount,
    weekly: weeklyTotals(lastYear),
  };
}

function streaks(calendar) {
  let longest = { length: 0, start: null, end: null };
  let run = { length: 0, start: null, end: null };
  for (const day of calendar) {
    if (day.count > 0) {
      run = run.length ? { ...run, length: run.length + 1, end: day.date } : { length: 1, start: day.date, end: day.date };
      if (run.length > longest.length) longest = run;
    } else {
      run = { length: 0, start: null, end: null };
    }
  }
  // A streak is still current if today has no contributions yet.
  let current = { length: 0, start: null, end: null };
  let i = calendar.length - 1;
  if (i >= 0 && calendar[i].count === 0) i--;
  for (; i >= 0 && calendar[i].count > 0; i--) {
    current = { length: current.length + 1, start: calendar[i].date, end: current.end ?? calendar[i].date };
  }
  return { current, longest };
}

function weeklyTotals(days) {
  const weeks = [];
  for (let i = days.length; i > 0; i -= 7) {
    weeks.unshift(days.slice(Math.max(0, i - 7), i).reduce((n, d) => n + d.count, 0));
  }
  return weeks;
}

const sum = (days) => days.reduce((n, d) => n + d.count, 0);
const isoDate = (date) => date.toISOString().slice(0, 10);

// --- Rendering ------------------------------------------------------------

const THEMES = {
  light: {
    bg: "#FFFFFF",
    bgTint: "#EFF6FF",
    border: "#DBE4F0",
    text: "#0F172A",
    muted: "#57606A",
    faint: "#E5EAF2",
    track: "#E2E8F0",
    glow: 0.16,
  },
  dark: {
    bg: "#0D1117",
    bgTint: "#0F1B33",
    border: "#243049",
    text: "#E6EDF3",
    muted: "#8B949E",
    faint: "#1C2536",
    track: "#1E293B",
    glow: 0.3,
  },
};

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fmt = (n) => n.toLocaleString("en-US");
function fmtDate(iso, withYear = true) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}${withYear ? `, ${y}` : ""}`;
}
function fmtRange(s) {
  if (!s.length) return "No active streak";
  const sameYear = s.start.slice(0, 4) === s.end.slice(0, 4);
  return `${fmtDate(s.start, !sameYear)} - ${fmtDate(s.end)}`;
}
const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function render(stats, themeName) {
  const t = THEMES[themeName];
  const W = 1000;
  const H = 300;
  const colW = W / 3;
  const ringR = 46;
  const ringC = 2 * Math.PI * ringR;
  const ringFill = stats.longest.length ? Math.min(1, stats.current.length / stats.longest.length) : 0;

  const prLabel = stats.pullRequestsIncludePrivate ? "Pull requests (incl. private)" : "Public pull requests";

  // Sparkline of weekly contributions over the last 12 months.
  const chartX = 40;
  const chartW = W - 80;
  const chartTop = 222;
  const chartH = 44;
  // Square-root scale keeps quiet weeks visible next to very busy ones.
  const max = Math.sqrt(Math.max(1, ...stats.weekly));
  const step = chartW / stats.weekly.length;
  const barW = Math.max(2, step - 4);
  const bars = stats.weekly
    .map((n, i) => {
      const x = (chartX + i * step + (step - barW) / 2).toFixed(1);
      // Empty weeks get a flat track line so they read differently from quiet weeks.
      if (n === 0) {
        return `<rect x="${x}" y="${chartTop + chartH - 1}" width="${barW.toFixed(1)}" height="1" fill="${t.track}"/>`;
      }
      const h = Math.max(4, Math.round((Math.sqrt(n) / max) * chartH));
      return `<rect class="bar" x="${x}" y="${chartTop + chartH - h}" width="${barW.toFixed(1)}" height="${h}" rx="1.5"/>`;
    })
    .join("");

  const stat = (cx, value, label, sub) => `
    <text x="${cx}" y="98" class="num" text-anchor="middle">${escape(value)}</text>
    <text x="${cx}" y="128" class="label" text-anchor="middle">${escape(label)}</text>
    <text x="${cx}" y="150" class="sub" text-anchor="middle">${escape(sub)}</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
  <title id="title">GitHub activity for ${escape(stats.login)}</title>
  <desc id="desc">${fmt(stats.total)} contributions including private work since ${fmtDate(stats.since)}. Current streak ${stats.current.length} days, longest streak ${stats.longest.length} days. ${fmt(stats.lastYear)} contributions in the last 12 months, ${fmt(stats.pullRequests)} pull requests, ${stats.publicRepos} public repositories.</desc>
  <defs>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#1E40AF"/>
      <stop offset="0.55" stop-color="#2563EB"/>
      <stop offset="1" stop-color="#06B6D4"/>
    </linearGradient>
    <linearGradient id="bars" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#2563EB"/>
      <stop offset="1" stop-color="#22D3EE"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#3B82F6" stop-opacity="${t.glow}"/>
      <stop offset="1" stop-color="#3B82F6" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="card"><rect width="${W}" height="${H}" rx="16"/></clipPath>
  </defs>
  <style>
    text { font-family: ${FONT}; }
    .num { font-size: 34px; font-weight: 600; fill: ${t.text}; letter-spacing: -0.5px; }
    .label { font-size: 14px; font-weight: 500; fill: ${t.text}; }
    .sub { font-size: 12.5px; fill: ${t.muted}; }
    .caption { font-size: 13px; fill: ${t.muted}; }
    .bar { fill: url(#bars); }
    .ring { stroke-dasharray: ${ringC.toFixed(2)}; stroke-dashoffset: ${(ringC * (1 - ringFill)).toFixed(2)}; }
    .glow { animation: drift 14s ease-in-out infinite alternate; }
    .pulse { animation: pulse 3s ease-in-out infinite; }
    /* Only ambient motion: every first frame is a complete card, so static renderers show real data. */
    @keyframes drift { to { transform: translate(120px, 10px); } }
    @keyframes pulse { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.6; } }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
  </style>
  <g clip-path="url(#card)">
    <rect width="${W}" height="${H}" fill="${t.bg}"/>
    <rect width="${W}" height="${H}" fill="${t.bgTint}" opacity="0.55"/>
    <ellipse class="glow" cx="420" cy="40" rx="360" ry="140" fill="url(#glow)"/>
    <rect width="${W}" height="3" fill="url(#brand)"/>
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="15.5" fill="none" stroke="${t.border}"/>

  <g>
    ${stat(colW / 2, fmt(stats.total), "Contributions (incl. private)", `${fmtDate(stats.since)} - present`)}
    <circle class="pulse" cx="${colW * 1.5}" cy="86" r="${ringR + 9}" fill="none" stroke="#3B82F6" stroke-width="1.5"/>
    <circle cx="${colW * 1.5}" cy="86" r="${ringR}" fill="none" stroke="${t.track}" stroke-width="6"/>
    ${
      // A zero-length arc with a round linecap still draws a dot, so skip it.
      stats.current.length
        ? `<circle class="ring" cx="${colW * 1.5}" cy="86" r="${ringR}" fill="none" stroke="url(#brand)" stroke-width="6" stroke-linecap="round" transform="rotate(-90 ${colW * 1.5} 86)"/>`
        : ""
    }
    <text x="${colW * 1.5}" y="93" class="num" text-anchor="middle">${stats.current.length}</text>
    <text x="${colW * 1.5}" y="112" class="sub" text-anchor="middle">${stats.current.length === 1 ? "day" : "days"}</text>
    <text x="${colW * 1.5}" y="160" class="label" text-anchor="middle">Current streak</text>
    <text x="${colW * 1.5}" y="180" class="sub" text-anchor="middle">${escape(fmtRange(stats.current))}</text>
    ${stat(colW * 2.5, `${stats.longest.length} days`, "Longest streak", fmtRange(stats.longest))}
  </g>

  <line x1="${colW}" y1="48" x2="${colW}" y2="168" stroke="${t.faint}"/>
  <line x1="${colW * 2}" y1="48" x2="${colW * 2}" y2="168" stroke="${t.faint}"/>

  <g>${bars}</g>
  <text x="${chartX}" y="${chartTop - 10}" class="caption">${fmt(stats.lastYear)} contributions in the last 12 months</text>
  <text x="${chartX + chartW}" y="${chartTop - 10}" class="caption" text-anchor="end">${escape(prLabel)}: ${fmt(stats.pullRequests)}  ·  Public repositories: ${stats.publicRepos}  ·  Updated ${fmtDate(stats.today)}</text>
</svg>
`;
}

// --- Main -----------------------------------------------------------------

const stats = await fetchStats();
await mkdir(outDir, { recursive: true });
for (const theme of Object.keys(THEMES)) {
  await writeFile(path.join(outDir, `stats-${theme}.svg`), render(stats, theme));
}

const { weekly, ...summary } = stats;
console.log(JSON.stringify({ ...summary, weeks: weekly.length }, null, 2));
