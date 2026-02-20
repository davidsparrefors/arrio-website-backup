export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "what-ai-visibility-means-for-enterprise-software-teams",
    title: "What AI Visibility Actually Means for Enterprise Software Teams",
    excerpt: "Most organisations have invested heavily in AI tooling for their software teams. Far fewer know whether those investments are delivering anything.",
    content: `# What AI Visibility Actually Means for Enterprise Software Teams

Most organisations have invested heavily in AI tooling for their software teams. Far fewer know whether those investments are delivering anything measurable.

## The Problem With How AI Adoption Is Currently Measured

When companies try to assess AI adoption inside their engineering functions, they almost always rely on one of two approaches: asking people (surveys, manager check-ins) or counting licences (how many Copilot seats are active, how many Cursor subscriptions are running). Neither tells you what you need to know.

Surveys measure perception. Licence counts measure payment. Neither measures output.

The question that actually matters is: **what is your code shipping faster, and by how much?**

## What Genuine AI Visibility Looks Like

Real AI visibility is code-first. It operates at the level of commits, pull requests, review cycles, and deployment frequency — not at the level of tool subscriptions or developer sentiment.

When you have genuine visibility, you can answer questions like:

- Which parts of the codebase are seeing AI-assisted output patterns (higher velocity, lower defect density per commit)?
- Which teams are adopting AI workflows in a way that compounds over time versus teams that adopted tools but reverted to manual patterns within 90 days?
- What is the measurable delta in throughput — and is it attributable to tooling, or to headcount changes, or to project type?

These are not survey questions. They require instrumentation at the repository and CI/CD layer.

## Why This Matters Beyond Engineering

For executives and procurement teams, this is fundamentally a capital allocation question. Software tooling budgets have grown significantly on the back of AI promises. Without visibility into actual productivity outcomes, there is no basis for deciding whether to expand, consolidate, or renegotiate those investments.

For M&A contexts, AI visibility becomes even more critical. A target company's engineering team may present as highly AI-enabled in pitches and in management interviews. Code-layer analysis often tells a different story — or a more nuanced one.

## Getting Started

AI visibility doesn't require a full instrumentation overhaul from day one. The highest-signal starting points are:

1. **Commit pattern analysis** — velocity, frequency, and size distributions across teams over time
2. **Review cycle benchmarking** — time from PR open to merge, correlated with AI tooling rollout dates
3. **Defect attribution** — where are post-deployment bugs originating, and is that changing?

The goal is not to surveil engineers. It is to give leadership an honest, data-grounded picture of where AI is compounding value and where it isn't.

## Placeholder Note

*This is a placeholder post. Real article content will be added here. The structure above demonstrates the formatting and depth expected for Arrio editorial content.*
    `,
    author: "David Sparrefors",
    date: "2026-02-20",
    readTime: "6 min read",
    category: "AI STRATEGY",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "five-red-flags-software-due-diligence",
    title: "Five Red Flags in Software Due Diligence That M&A Teams Miss",
    excerpt: "Technical due diligence is often treated as a checklist exercise. The most costly mistakes happen in the gaps between the standard questions.",
    content: `# Five Red Flags in Software Due Diligence That M&A Teams Miss

Technical due diligence is often treated as a checklist exercise. The most costly mistakes happen in the gaps between the standard questions.

## Why Standard DD Falls Short

Most technical due diligence processes cover the obvious ground: architecture documentation, security posture, infrastructure costs, and a high-level code review. These are necessary. They are rarely sufficient.

The gap is in the dynamic picture — how the engineering function actually operates, not just what it has produced so far. That gap is where post-acquisition surprises live.

## Red Flag 1: Engineering Velocity Claims That Don't Match Code History

Management teams frequently present AI-driven productivity narratives during a deal process. "Our team is 40% more productive since we rolled out Copilot." These claims are almost never validated against actual repository data.

A code-layer analysis of commit frequency, PR cycle times, and deployment cadence over the past 18–24 months often tells a more accurate story. Sometimes it confirms the claim. Often, it reveals that velocity improvements are attributable to headcount additions or scope reductions rather than AI tooling.

## Red Flag 2: Undisclosed Technical Debt in Non-Core Modules

Due diligence naturally focuses on the core product. Legacy modules, internal tooling, and integrations layer frequently escape scrutiny. These are often where the real debt sits — and where post-acquisition engineering capacity disappears for months.

A full dependency and coupling analysis across the entire codebase, not just the flagship product, is the baseline standard. It is rarely performed.

## Red Flag 3: Key-Person Risk Hidden in Commit History

Commit attribution analysis frequently reveals that 60–80% of domain-critical code was written by one or two engineers. If those engineers are identified as flight risks, or if they are already on notice, the technical asset value of the business changes materially.

This is discoverable in the data. It is almost never surfaced in standard DD interviews.

## Red Flag 4: Vendor AI Adoption Overstated in Materials

Target companies increasingly position themselves as "AI-native" in pitch materials. The actual level of AI integration in the product and in the engineering workflow is frequently overstated.

Questions to validate this: What percentage of production code changes in the last 12 months originated from AI-assisted tooling? What is the AI tooling spend as a proportion of total engineering cost? What measurable output change correlates with AI rollout dates?

If a company cannot answer these questions with data, the AI-native positioning should be treated with scepticism.

## Red Flag 5: CI/CD and Testing Coverage Gaps

Deployment frequency and test coverage are among the most reliable proxies for engineering team quality and organisational maturity. Gaps here — infrequent deployments, low automated test coverage, manual QA processes — signal future cost and integration complexity.

These are measurable from pipeline logs and repository data. They are often self-reported by target companies in ways that obscure the real picture.

## Placeholder Note

*This is a placeholder post. Real article content will be added here. The structure above demonstrates the formatting and depth expected for Arrio editorial content.*
    `,
    author: "David Sparrefors",
    date: "2026-02-12",
    readTime: "7 min read",
    category: "DUE DILIGENCE",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "measure-vendor-ai-adoption-without-asking-the-vendor",
    title: "How to Measure Vendor AI Adoption Without Asking the Vendor",
    excerpt: "Vendors will tell you they are AI-native. Here is how to find out whether that is true using signals that don't rely on their cooperation.",
    content: `# How to Measure Vendor AI Adoption Without Asking the Vendor

Vendors will tell you they are AI-native. Every vendor will tell you this. Here is how to find out whether that is true using signals that don't rely on their cooperation.

## The Problem With Vendor-Supplied AI Metrics

When enterprise procurement teams or investors ask vendors about AI adoption, they receive marketing narratives. This is not cynicism — it is a structural reality. Vendors are incentivised to present their AI capabilities in the most favourable light possible, and the questions typically asked are too vague to surface meaningful data.

"Do you use AI in your development process?" is not a useful question. "What percentage of production deployments in the past 90 days involved code that originated from AI-assisted tools?" is a useful question — and most vendors are not prepared to answer it with data.

## External Signals Worth Analysing

A meaningful picture of vendor AI maturity can be assembled from public and semi-public signals without requiring vendor cooperation.

### Engineering Job Postings (Historical and Current)

How vendors recruit engineers over time is one of the most reliable indicators of their actual technology stack and working practices. A vendor claiming AI-native development processes whose job postings consistently require manual QA skills or who never mentions LLM integration or AI tooling in requirements is signalling a gap.

### Open Source Repository Activity

Where vendors maintain public repositories — or where their engineers contribute to open source — commit patterns, tooling dependencies, and CI/CD configurations are visible. These reveal workflow maturity independent of any vendor claims.

### Developer Community Footprint

Conference talks, blog posts, and technical writing from a vendor's engineering team are qualitative signals. A genuinely AI-native engineering function produces engineers who write and speak about AI workflows. The absence of this output is worth noting.

### Product Release Cadence

AI-enabled development teams typically demonstrate measurable improvements in release frequency over time. Public release notes, changelog histories, and app store update frequencies are all accessible data points that can be analysed for velocity trends.

## What to Ask When You Do Have Access

For vendors who are in active procurement or partnership discussions and who will cooperate with a more detailed assessment, the most useful questions are:

1. Provide a breakdown of AI tooling spend as a percentage of total engineering cost for the last four quarters.
2. What is the measured change in deployment frequency since AI tooling was introduced? Provide pipeline logs.
3. What percentage of code changes in the last 90 days were AI-assisted, by your own tooling's measurement?

These questions require data rather than narrative. Vendors who can answer them with specifics are more likely to have genuine AI maturity. Vendors who respond with general statements about AI strategy are not.

## Building a Vendor Scorecard

Across a vendor portfolio, these signals can be aggregated into a standardised scorecard covering:

- **AI tooling investment** (spend and headcount allocation)
- **Delivery velocity** (release cadence over time)
- **Workflow evidence** (public signals from engineering team)
- **Measurable output claims** (data-backed vs narrative-backed)

This gives procurement teams an objective basis for tier-ranking vendors by AI maturity — without depending on vendors to assess themselves.

## Placeholder Note

*This is a placeholder post. Real article content will be added here. The structure above demonstrates the formatting and depth expected for Arrio editorial content.*
    `,
    author: "David Sparrefors",
    date: "2026-02-05",
    readTime: "5 min read",
    category: "ENTERPRISE SOFTWARE",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop&q=60",
  },
];
