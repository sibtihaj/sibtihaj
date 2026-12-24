<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/banner-dark.svg" />
  <img src=".github/readme/banner-light.svg" width="100%" alt="Syed Ibtihaj Ul Haque. I work on developer tooling, infrastructure and LLM systems, and I like knowing how things behave once they reach production." />
</picture>
</p>

<p align="center">
  <a href="https://syedibtihaj.com"><img src=".github/readme/badge-portfolio.svg" height="32" alt="Portfolio: syedibtihaj.com" /></a>
  <a href="https://www.linkedin.com/in/ib-02"><img src=".github/readme/badge-linkedin.svg" height="32" alt="LinkedIn: ib-02" /></a>
  <a href="https://syedibtihaj.com/resume"><img src=".github/readme/badge-resume.svg" height="32" alt="Resume: online" /></a>
</p>

## About

Most of what I know comes from production systems that broke in ways nobody planned for.
I've spent years debugging Kubernetes clusters, Terraform Enterprise installs in air-gapped networks and service meshes in other people's data centres, usually while something important was down.
That taught me to care about what software does after it ships: how it fails, how you observe it, and how you get it back.
I bring that to everything I build, from client applications at my studio, Webifex Labs, to an AI marking platform, a desktop app for coding agents and the open-source tools below.

## What I'm working on: AI code review at CodeRabbit

I'm a Senior Product Support Engineer at CodeRabbit, which reviews pull requests with AI on GitHub, GitLab, Bitbucket and Azure DevOps, and in the IDE and CLI.

The way software gets built is changing quickly.
AI coding agents can now write a feature in minutes, so the slow and risky step is no longer writing code but understanding it: is this change correct, safe and something the team actually wants to own?
Review used to be a formality that one tired person did at the end of the day.
It's becoming the main quality gate in the lifecycle.
CodeRabbit sits at that point, reading every change in the context of the whole codebase and giving engineers a first pass so their own attention goes to the decisions that matter.

My part is the enterprise self-hosted side: running it inside customers' own infrastructure, reproducing bugs, writing them up for engineering and starting to ship fixes myself.

## What I'm building

### Open source

| Project | What it is | Status |
| --- | --- | --- |
| [bolt](https://github.com/sibtihaj/bolt) | Provisions Terraform Enterprise test environments in one command, so reproducing a customer issue takes minutes instead of an afternoon. Go, installable from my [Homebrew tap](https://github.com/sibtihaj/homebrew-tap). | Preparing the first public release |

### DORM

DORM (Dispatch. Orchestrate. Review. Merge.) is a macOS desktop app I'm building through Webifex Labs for running Claude Code and Codex side by side.
It brings agent chat, Git worktrees and pull request review into one window, and it's designed to leave as much RAM as possible for the agents, builds and tests themselves.

- **One worktree per task:** each agent gets its own branch, worktree and chat, so several can work on the same repository without stepping on each other.
- **Orchestration in chat:** ask for a team of workers, watch up to six live in split panes, and redirect, follow up or stop one while the others keep going.
- **Memory first:** a Rust scheduler holds new messages when macOS reports memory pressure and releases them one at a time as the Mac recovers.
  One shared reader feeds every visible pane, and the browser preview creates a single WebKit view only when you open it.
- **Review beside the conversation:** a pull request pane with files, commits and checks, Mermaid diagrams rendered in chat, and read-only Codex reviews before you push.
- **Bots that sit idle:** saved review bots keep their instructions and history on disk and need no running agent process between jobs.

With no sessions open it uses about 330 MB on a 24 GB MacBook Pro, and the scheduler stays around 5 MiB while monitoring eight workers.
It's in private preview for Apple silicon.

**Stack:** Rust, Tauri 2, React 19, TypeScript, Vite, TanStack Virtual, Mermaid with ELK layouts, Vitest.

### Studifex

I'm Founder and CTO of Studifex, an AI marking platform for VCE students, built through Webifex Labs.
Students photograph their handwritten maths working and get marked step by step against the official marking guide.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/studifex-pipeline-dark.svg" />
  <img src=".github/readme/studifex-pipeline-light.svg" width="100%" alt="Studifex marking pipeline: photo, OCR, retrieval, marking, judge, feedback" />
</picture>

The parts I designed and built:

- **Reading the work:** Mathpix OCR turns handwriting into LaTeX that can be compared with model solutions.
- **Finding the right solution:** dense and sparse Pinecone indexes searched in parallel, merged with reciprocal rank fusion and reranked with BGE, with Cohere Rerank as a fallback.
- **Marking:** a LangGraph workflow marks each step against the rubric.
  Claude on AWS Bedrock judges every grounded mark, with Haiku as a fallback and a stronger escalation pass for hard or inconsistent cases.
- **Knowing whether it's right:** an evaluation runner measures agreement with human markers.
  Those results are why I moved the judge from open-source models to Bedrock.
- **Running it:** a Python FastAPI service on AWS EC2, deployed by GitHub Actions with OIDC, traced with Langfuse and OpenTelemetry, with errors in Sentry and logs in Axiom.

### Other things I've built

| Project | What it is | Stack |
| --- | --- | --- |
| [ai-incident-assistant](https://github.com/sibtihaj/ai-incident-assistant) | Incident response assistant with MCP incident tools and template-driven CAN and RCA reports. [Live](https://ai-incident-assistant.vercel.app/) · [case study](https://syedibtihaj.com/projects/ai-incident-assistant) | Next.js, Supabase, LangChain, MCP, Vercel AI Gateway, LangSmith |
| [go-booking-system](https://github.com/sibtihaj/go-booking-system) | A booking platform built to stay correct under load, with race-safe reservations and full telemetry. [Live](https://go-booking-system.vercel.app/) · [case study](https://syedibtihaj.com/projects/ib-scheduling) | Go, pgx, Next.js, Supabase Postgres, Prometheus, Grafana |
| [notetaker-mcp](https://github.com/sibtihaj/notetaker-mcp) | MCP server for taking notes and fetching transcripts. | Python, MCP |
| Client work | 20+ production websites and web applications through Webifex Labs, including e-commerce with Stripe and PayPal and AI features for pharmaceutical and legal clients. | Next.js, TypeScript, React, PostgreSQL, MongoDB |

## What I work with

| Area | Tools |
| :--- | :--- |
| Languages | <picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/stack-languages-dark.svg" /><img src=".github/readme/stack-languages-light.svg" height="42" alt="" /></picture><br />Rust, Python, TypeScript, Go, HCL |
| AI and LLM systems | <picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/stack-ai-dark.svg" /><img src=".github/readme/stack-ai-light.svg" height="42" alt="" /></picture><br />Anthropic Claude, AWS Bedrock, OpenAI API, LangGraph, LangChain, Model Context Protocol, Vercel AI SDK, Pinecone, hybrid retrieval and reranking, LLM evaluation, Langfuse, LangSmith |
| Infrastructure | <picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/stack-infrastructure-dark.svg" /><img src=".github/readme/stack-infrastructure-light.svg" height="42" alt="" /></picture><br />Kubernetes, Docker, Podman, Terraform Enterprise, Consul, Nomad, Vault, PostgreSQL, Redis |
| Cloud | <picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/stack-cloud-dark.svg" /><img src=".github/readme/stack-cloud-light.svg" height="42" alt="" /></picture><br />AWS (EKS, ECS, EC2, Bedrock, RDS, S3, IAM), GCP, Azure |
| Observability and delivery | <picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/stack-delivery-dark.svg" /><img src=".github/readme/stack-delivery-light.svg" height="42" alt="" /></picture><br />OpenTelemetry, Prometheus, Grafana, Datadog, Sentry, GitHub Actions, Argo CD, Vercel |
| Web and desktop | <picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/stack-web-dark.svg" /><img src=".github/readme/stack-web-light.svg" height="42" alt="" /></picture><br />Next.js, React, Tauri, Node.js, FastAPI, Supabase |

## What I'm interested in

- How AI changes code review, testing and ownership when most code is no longer typed by hand.
- Evaluating LLM systems properly, measuring whether they're right rather than guessing from a few examples.
- Self-hosted and air-gapped software, and what it takes to make it boring to run.
- Fast, light developer tools.

Certified in AWS Solutions Architect - Associate, Kubernetes (CKA), Terraform and Consul.
Currently completing the Machine Learning Specialization from DeepLearning.AI.

## Writing

Public Terraform Enterprise support articles I wrote at HashiCorp.
HashiCorp Support content moved to IBM Support on April 1, 2026, so each article lives on both sites.

- **The Hidden Cost of Docker Prune in Terraform Enterprise Production Environments** - [IBM Support](https://www.ibm.com/support/pages/hidden-cost-docker-prune-troubleshooting-challenges-production-environments) - [HashiCorp Support](https://support.hashicorp.com/hc/en-us/articles/41908140525715-The-Hidden-Cost-of-Docker-Prune-Troubleshooting-Challenges-in-Production-Environments)
- **Terraform Enterprise Limits and Quotas: What to Size Before You Scale** - [IBM Support](https://www.ibm.com/support/pages/terraform-enterprise-limits-and-quotas) - [HashiCorp Support](https://support.hashicorp.com/hc/en-us/articles/43153290742547-Terraform-Enterprise-Limits-and-Quotas)
- **Container ptfe_base_startup Failed: Timeout Waiting for Startup Sequencing (Phase 1)** - [IBM Support](https://www.ibm.com/support/pages/container-ptfebasestartup-failed-timeout-waiting-event-startup-sequencing-phase-1) - [HashiCorp Support](https://support.hashicorp.com/hc/en-us/articles/44027916694419-Container-ptfe-base-startup-failed-Timeout-waiting-for-event-startup-sequencing-phase-1)

More context on each one is on [syedibtihaj.com/blog](https://syedibtihaj.com/blog).

## GitHub stats

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/sibtihaj/sibtihaj/output/stats-dark.svg" />
  <img src="https://raw.githubusercontent.com/sibtihaj/sibtihaj/output/stats-light.svg" width="100%" alt="GitHub activity: contributions including private work, current and longest streak, and contributions over the last 12 months" />
</picture>

## Get in touch

The best way to reach me is on [LinkedIn](https://www.linkedin.com/in/ib-02), and more of my work is at [syedibtihaj.com](https://syedibtihaj.com).

## About this repository

This repository is the source of my portfolio at [syedibtihaj.com](https://syedibtihaj.com).
The profile overview above is this README, and the site itself lives in the code alongside it.

<details>
<summary>Run it locally</summary>

### Tech stack

- Next.js (App Router) with React and TypeScript
- Tailwind CSS
- MDX for blog articles and case study content
- GSAP and Motion for animation

### Setup

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:3000.

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js dev server (webpack) |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run capture:grafana` | Capture the Grafana dashboard screenshot used in a case study |

### Environment variables

No variables are required for local development.
The canonical site URL is resolved in `lib/site.ts`, in this order:

1. `NEXT_PUBLIC_SITE_URL`, an override for any environment
2. `https://syedibtihaj.com` when `VERCEL_ENV=production`
3. `VERCEL_URL` for preview deployments
4. `http://localhost:3000` locally

### Project structure

| Path | Contents |
| --- | --- |
| `app/` | Routes: home, about, projects, blog, resume, contact, sitemap and robots |
| `components/` | UI components, banners, diagrams and case study content |
| `constants/` | Timeline, resume content, certifications, products and navigation data |
| `lib/` | Shared helpers such as the site URL |
| `public/` | Images, certification badges and the resume PDF |
| `scripts/` | Maintenance scripts |

### Deployment

The site is deployed on Vercel.
Production serves `https://syedibtihaj.com`, and every pull request gets a preview deployment.

</details>
