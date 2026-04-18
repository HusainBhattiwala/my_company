export type Project = {
	slug: string;
	n: string;
	title: string;
	kind: string;
	year: string;
	status: "Live" | "Shipping";
	tags: string[];
	hue: string;
	client: string;
	timeline: string;
	team: string;
	role: string;
	brief: string;
	outcome: string;
	sections: { h: string; b: string }[];
	nextSlug: string;
};

export const PROJECTS: Project[] = [
	{
		slug: "veloce-ai",
		n: "01",
		title: "Veloce AI",
		kind: "Our product · Voice agents",
		year: "2026",
		status: "Live",
		tags: ["OpenAI", "Swift", "Rust"],
		hue: "linear-gradient(135deg, #1a3a2e, #0d1f18)",
		client: "Kove & Co",
		timeline: "9 months",
		team: "4 engineers",
		role: "Product · design + engineering",
		brief:
			"A real-time voice agent platform for support, sales, and ops. Built on our own inference stack — sub-300ms latency, 30+ languages, runs anywhere.",
		outcome:
			"42k active users across 120 companies. Handles 40% of inbound support tickets for the median customer. Pre-seed closed in month six.",
		sections: [
			{
				h: "The problem",
				b: "Every voice AI demo we saw was slow, stilted, or only worked in English. Real support teams needed something that felt human in production — not a keynote.",
			},
			{
				h: "What we built",
				b: "A Rust inference router, a Swift control plane, and an agent runtime that lets teams compose voice flows without writing glue code. Custom wake-word and barge-in models, tuned in-house.",
			},
			{
				h: "Outcome",
				b: "Shipped to 120 teams in under a year. Flagship customer (40-seat support team) replaced 40% of ticket volume in month one. Now our highest-margin product line.",
			},
		],
		nextSlug: "clearloop",
	},
	{
		slug: "clearloop",
		n: "02",
		title: "Clearloop",
		kind: "Our product · Workflow AI",
		year: "2025",
		status: "Live",
		tags: ["Anthropic", "Next.js"],
		hue: "linear-gradient(135deg, #2a1a3a, #140a1e)",
		client: "Kove & Co",
		timeline: "6 months",
		team: "3 engineers",
		role: "Product · design + engineering",
		brief:
			"An opinionated workflow automation tool for small teams. Natural-language automations backed by a deterministic runtime — not brittle prompt chains.",
		outcome:
			"800 teams in private beta. Average 14 hours/week reclaimed per team. Used internally at Kove for everything from onboarding to incident triage.",
		sections: [
			{
				h: "The ask",
				b: "We were drowning in our own busywork — CRM updates, support triage, deploy checklists. Every automation tool we tried was either too rigid or pretended an LLM could do anything.",
			},
			{
				h: "What we built",
				b: "A typed workflow DSL, a visual editor, and an Anthropic-backed planner that picks deterministic steps from a library rather than improvising code at runtime.",
			},
			{
				h: "Outcome",
				b: "Our own team got 14 hours/week back. Opened private beta to 800 teams in three months. Now a standalone product line, priced per workflow-run.",
			},
		],
		nextSlug: "northwind",
	},
	{
		slug: "northwind",
		n: "03",
		title: "Northwind Finance",
		kind: "Client · FinTech iOS",
		year: "2025",
		status: "Live",
		tags: ["Swift", "Stripe"],
		hue: "linear-gradient(135deg, #3a2814, #1a100a)",
		client: "Northwind Inc.",
		timeline: "14 weeks",
		team: "2 engineers",
		role: "Full build · design + engineering",
		brief:
			"A challenger fintech app for freelancers in emerging markets. Built from zero: native iOS app, marketing site, admin dashboard, and a Stripe-powered payout pipeline.",
		outcome:
			"Shipped on App Store in 14 weeks. 12,000 signups in first 60 days. Zero production incidents in the first quarter.",
		sections: [
			{
				h: "The ask",
				b: "Maya had six months of runway and needed to ship something real to raise a seed. No dev team yet. We took the whole thing end to end — design, backend, iOS, dashboard.",
			},
			{
				h: "What we built",
				b: "A native iOS app (Swift + SwiftUI), a Next.js marketing site, an admin dashboard, and a Postgres-backed payout engine that talks to Stripe Connect. Everything shares a single TypeScript API surface via tRPC.",
			},
			{
				h: "Outcome",
				b: "Live in the App Store 14 weeks after kickoff. 12k signups in the first two months. Series seed closed in month four. We're now on retainer for feature work.",
			},
		],
		nextSlug: "helium",
	},
	{
		slug: "helium",
		n: "04",
		title: "Helium Studio",
		kind: "Client · Design platform",
		year: "2025",
		status: "Shipping",
		tags: ["Next.js", "Figma API"],
		hue: "linear-gradient(135deg, #3a1a1a, #1f0d0d)",
		client: "Helium Labs",
		timeline: "11 weeks",
		team: "2 engineers",
		role: "Core rewrite + launch",
		brief:
			"A design-to-production platform that turns Figma frames into shippable React components. Helium's first engineering team had stalled; we took over and shipped.",
		outcome:
			"Core rewrite in six weeks. Beta opened in eleven. Growing 22% week-over-week at handoff.",
		sections: [
			{
				h: "The ask",
				b: "Dara had been bleeding cash on a dev shop for seven months with nothing to show. We scoped a rewrite in week one and took the whole thing.",
			},
			{
				h: "What we built",
				b: "A new runtime on top of the Figma REST + Webhooks API, a Next.js web app, a generator that produces typed React components from frames with variants intact.",
			},
			{
				h: "Outcome",
				b: "Beta live in 11 weeks. 22% WoW growth at handoff. Dara's team took over ongoing work with a clean repo and full docs.",
			},
		],
		nextSlug: "veloce-ai",
	},
];

export function findProject(slug: string): Project | undefined {
	return PROJECTS.find((p) => p.slug === slug);
}
