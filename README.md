<h1 align="center">Syed Ibtihaj Ul Haque</h1>

<p align="center">
Product support engineer for self-hosted developer and infrastructure platforms, with a software engineering practice alongside it.
</p>

<p align="center">
Melbourne, VIC, Australia - Nearly five years in cloud and platform support, since my first AWS role in January 2022
</p>

<p align="center">
  <a href="https://syedibtihaj.com"><img src="https://img.shields.io/badge/Portfolio-syedibtihaj.com-1E40AF?style=flat-square" alt="Portfolio" /></a>
  <a href="https://www.linkedin.com/in/ib-02"><img src="https://img.shields.io/badge/LinkedIn-ib--02-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://syedibtihaj.com/resume"><img src="https://img.shields.io/badge/Resume-online-2563EB?style=flat-square" alt="Resume" /></a>
</p>

---

## About

I spend most of my day inside other people's production systems.
At AWS that meant Amazon EKS escalations for business-critical container workloads, and at HashiCorp (IBM) it meant self-managed Terraform Enterprise, Consul and Nomad running in customers' own clouds, data centres and air-gapped networks.
Today I support CodeRabbit's AI code review platform and help build support for its enterprise self-hosted deployments, which includes reproducing bugs, logging them with evidence, and submitting fixes as pull requests.
Outside of support I build software: through Webifex Labs I have delivered 20+ production web applications, and I build tools like the ones below to make incident work and infrastructure testing less manual.

## Experience

**CodeRabbit** - Senior Product Support Engineer - Aug 2026 to present

- Investigate customer-reported bugs, reproduce them with root-cause evidence, log them in Linear, and submit fixes as pull requests for engineering review.
- Help build the support capability for enterprise self-hosted (on-premises) deployments, an early-stage offering: troubleshooting runbooks, diagnostic data collection, escalation paths and reproduction environments.
- Act as a technical point of contact for early self-hosted customers on installation, configuration and Git platform integrations (GitHub, GitLab, Bitbucket, Azure DevOps).

**HashiCorp (IBM)** - Senior Product Support Engineer (Enterprise & On-Premises) - Nov 2024 to Jul 2026

- Supported self-managed Terraform Enterprise, Consul Enterprise and Nomad Enterprise in customers' own AWS, Azure and GCP accounts, private data centres and air-gapped networks.
- Owned Sev1 incidents where a TFE outage halted infrastructure delivery across a whole organisation, keeping every change in live production evidence-based, reviewed and reversible.
- Led an observability initiative on TFE telemetry and authored customer documentation and sample Datadog and Grafana dashboards for early detection of service degradation.
- Led a Hack Week team that built NexSev, an AI incident response assistant with a Slack bot, Zendesk and knowledge base integrations, custom MCP tools and a Next.js interface that drafts CAN and RCA reports.

**Webifex Labs** - Founder & Lead Engineer (Part-time / Freelance) - Aug 2022 to present

- Led a development team delivering 20+ production web applications for pharmaceutical, education and non-profit clients with Next.js, TypeScript and React.
- Built e-commerce platforms with Stripe and PayPal integrations, authentication and PostgreSQL or MongoDB backends.
- Built the Python FastAPI RAG service for an EdTech AI marking platform: hybrid Pinecone retrieval with reranking, a LangGraph marking workflow, Mathpix OCR, and AWS Bedrock as the grading judge, plus an evaluation runner for grading models.

**Amazon Web Services** - Cloud Support Engineer - Dec 2022 to Aug 2024

- Managed escalation tickets raised by Cloud Engineers for Amazon EKS and supported high-severity cases.
- Handled business-critical cases within a 4-hour resolution SLA.
- Completed the Subject Matter Expert technical pathway for EKS and served on the EKS on-call rotation.

**Amazon Web Services** - Associate Cloud Support Engineer - Jan 2022 to Dec 2022

- Handled Enterprise, Business and Developer support cases, mainly on Amazon EKS and ECS, in live contact with customers around the globe.
- Moved from a cybersecurity background to meeting KPIs in the containers profile.

Before AWS I worked in support and administration roles at the Department of Justice & Community Safety, Officeworks, the Summer Foundation and RMIT University (Sep 2017 to Jan 2022).

## Featured projects

| Project | What it is | Stack |
| --- | --- | --- |
| [bolt](https://github.com/sibtihaj/bolt) | Environment provisioning tool for Terraform Enterprise, installable from my [Homebrew tap](https://github.com/sibtihaj/homebrew-tap). | Go |
| [ai-incident-assistant](https://github.com/sibtihaj/ai-incident-assistant) | Incident response playground with authenticated chat, MCP incident tools, template-driven CAN and RCA generation, and gateway-routed models. [Live](https://ai-incident-assistant.vercel.app/) - [case study](https://syedibtihaj.com/projects/ai-incident-assistant) | Next.js, TypeScript, Supabase, LangChain, MCP, Vercel AI Gateway, LangSmith |
| [go-booking-system](https://github.com/sibtihaj/go-booking-system) | IB Scheduling, a booking platform built to stay correct under pressure, with race-safe reservations and full telemetry. [Live](https://go-booking-system.vercel.app/) - [case study](https://syedibtihaj.com/projects/ib-scheduling) | Go (chi, pgx, OIDC JWT), Next.js, Supabase Postgres, Railway, Vercel, Prometheus, Grafana |
| [notetaker-mcp](https://github.com/sibtihaj/notetaker-mcp) | MCP server for taking notes and fetching transcripts. | Python, MCP |
| [sibtihaj](https://github.com/sibtihaj/sibtihaj) | This repository, the source of my portfolio, with case studies, an on-site resume and my published support articles. [Live](https://syedibtihaj.com) | Next.js, TypeScript, Tailwind CSS |

## Tech stack

| Area | Tools |
| --- | --- |
| Languages | Go, TypeScript, Python, HCL |
| Infrastructure and HashiCorp | Terraform Enterprise, Consul, Nomad, Vault, Kubernetes, Docker, Podman, PostgreSQL, Redis |
| Cloud | AWS (EKS, ECS, RDS, VPC, S3, IAM, Bedrock), GCP, Azure |
| Observability and tooling | Prometheus, Grafana, Datadog, GitHub Actions, Argo CD, Vercel, Langfuse |
| Web | Next.js, React, Node.js, FastAPI, Supabase |
| AI and MCP | Model Context Protocol, Vercel AI SDK, OpenAI API, Anthropic Claude, LangGraph, Pinecone, RAG with hybrid retrieval and reranking, LLM evaluation |

## Certifications

| Certification | Issuer |
| --- | --- |
| AWS Certified Solutions Architect - Associate | Amazon Web Services |
| Certified Kubernetes Administrator (CKA) | The Linux Foundation / CNCF |
| HashiCorp Certified: Terraform Associate | HashiCorp |
| HashiCorp Certified: Consul Associate | HashiCorp |

I hold a Bachelor of Information Technology (Cybersecurity) from Monash University and am completing the Machine Learning Specialization from DeepLearning.AI on Coursera.

## Writing

Public Terraform Enterprise support articles I wrote at HashiCorp.
HashiCorp Support content moved to IBM Support on April 1, 2026, so each article lives on both sites.

- **The Hidden Cost of Docker Prune in Terraform Enterprise Production Environments** - [IBM Support](https://www.ibm.com/support/pages/hidden-cost-docker-prune-troubleshooting-challenges-production-environments) - [HashiCorp Support](https://support.hashicorp.com/hc/en-us/articles/41908140525715-The-Hidden-Cost-of-Docker-Prune-Troubleshooting-Challenges-in-Production-Environments)
- **Terraform Enterprise Limits and Quotas: What to Size Before You Scale** - [IBM Support](https://www.ibm.com/support/pages/terraform-enterprise-limits-and-quotas) - [HashiCorp Support](https://support.hashicorp.com/hc/en-us/articles/43153290742547-Terraform-Enterprise-Limits-and-Quotas)
- **Container ptfe_base_startup Failed: Timeout Waiting for Startup Sequencing (Phase 1)** - [IBM Support](https://www.ibm.com/support/pages/container-ptfebasestartup-failed-timeout-waiting-event-startup-sequencing-phase-1) - [HashiCorp Support](https://support.hashicorp.com/hc/en-us/articles/44027916694419-Container-ptfe-base-startup-failed-Timeout-waiting-for-event-startup-sequencing-phase-1)

More context on each one is on [syedibtihaj.com/blog](https://syedibtihaj.com/blog).

## GitHub stats

<p align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=sibtihaj&show_icons=true&hide_border=true&title_color=1E40AF&icon_color=2563EB" alt="GitHub stats" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=sibtihaj&layout=compact&hide_border=true&title_color=1E40AF" alt="Top languages" />
  <img height="165" src="https://streak-stats.demolab.com/?user=sibtihaj&hide_border=true&ring=2563EB&fire=1E40AF&currStreakLabel=1E40AF" alt="GitHub streak" />
</p>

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
