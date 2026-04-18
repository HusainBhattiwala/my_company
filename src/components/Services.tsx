import type { MouseEvent as ReactMouseEvent } from "react";
import { type CSSProperties, type ReactNode, useRef } from "react";

type IconKind = "saas" | "ai" | "web" | "mobile";

function ServiceIcon({ kind }: { kind: IconKind }) {
	const style: CSSProperties = {
		width: 32,
		height: 32,
		stroke: "currentColor",
		fill: "none",
		strokeWidth: 1.5,
		strokeLinecap: "round",
		strokeLinejoin: "round",
	};

	if (kind === "saas") {
		return (
			<svg viewBox="0 0 32 32" style={style} aria-hidden>
				<rect x="3" y="6" width="26" height="20" rx="3" />
				<path d="M3 11h26" />
				<circle cx="7" cy="8.5" r="0.6" fill="currentColor" />
				<circle cx="10" cy="8.5" r="0.6" fill="currentColor" />
				<path d="M9 18l4-4 4 4 5-5" className="svc-path" />
			</svg>
		);
	}
	if (kind === "ai") {
		return (
			<svg viewBox="0 0 32 32" style={style} aria-hidden>
				<circle cx="16" cy="16" r="4" />
				<circle
					cx="16"
					cy="16"
					r="10"
					className="svc-orbit"
					style={{ transformOrigin: "16px 16px" }}
				/>
				<circle cx="26" cy="16" r="1.8" fill="currentColor" />
				<circle cx="6" cy="16" r="1.8" fill="currentColor" opacity="0.5" />
			</svg>
		);
	}
	if (kind === "web") {
		return (
			<svg viewBox="0 0 32 32" style={style} aria-hidden>
				<path d="M6 22l-3-4 3-4" className="svc-bracket-l" />
				<path d="M26 22l3-4-3-4" className="svc-bracket-r" />
				<path d="M19 8l-6 16" />
			</svg>
		);
	}
	return (
		<svg viewBox="0 0 32 32" style={style} aria-hidden>
			<rect x="9" y="3" width="14" height="26" rx="3" />
			<path d="M14 25h4" />
			<circle
				cx="16"
				cy="10"
				r="2"
				className="svc-ping"
				fill="#c6ff3d"
				fillOpacity="0.25"
			/>
		</svg>
	);
}

function SpotlightCard({
	featured,
	style,
	children,
}: {
	featured?: boolean;
	style?: CSSProperties;
	children: ReactNode;
}) {
	const ref = useRef<HTMLDivElement | null>(null);

	const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
		const el = ref.current;
		if (!el) return;
		const r = el.getBoundingClientRect();
		const mx = ((e.clientX - r.left) / r.width) * 100;
		const my = ((e.clientY - r.top) / r.height) * 100;
		const rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
		const ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
		el.style.setProperty("--mx", `${mx}%`);
		el.style.setProperty("--my", `${my}%`);
		el.style.setProperty("--rx", `${rx}deg`);
		el.style.setProperty("--ry", `${ry}deg`);
	};

	const onLeave = () => {
		const el = ref.current;
		if (!el) return;
		el.style.setProperty("--rx", "0deg");
		el.style.setProperty("--ry", "0deg");
	};

	return (
		<div
			ref={ref}
			onMouseMove={onMove}
			onMouseLeave={onLeave}
			className={`k-card svc-card spotlight${featured ? " is-featured" : ""}`}
			style={style}
		>
			<div className="spotlight-layer" aria-hidden />
			<div className="spotlight-border" aria-hidden />
			<div
				style={{
					position: "relative",
					zIndex: 2,
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					height: "100%",
				}}
			>
				{children}
			</div>
		</div>
	);
}

type Service = {
	n: string;
	kind: IconKind;
	title: string;
	blurb: string;
	tags: string[];
	featured?: boolean;
};

const ITEMS: Service[] = [
	{
		n: "01",
		kind: "saas",
		title: "AI SaaS",
		blurb:
			"Our flagship products. Voice agents, workflow automation, and AI copilots — all live in production today.",
		tags: ["Product", "Live"],
		featured: true,
	},
	{
		n: "02",
		kind: "ai",
		title: "AI integrations",
		blurb:
			"RAG pipelines, agent systems, and custom model fine-tuning for teams who want to move fast without building a research org.",
		tags: ["OpenAI", "Anthropic", "pgvector"],
	},
	{
		n: "03",
		kind: "web",
		title: "Web development",
		blurb:
			"Landing pages, marketing sites, dashboards, full-stack apps. Next.js and TypeScript, shipped on a deadline.",
		tags: ["Next.js", "TypeScript", "Postgres"],
	},
	{
		n: "04",
		kind: "mobile",
		title: "App development",
		blurb:
			"Native iOS and Android. Cross-platform when it makes sense. Shipped to the App Store, not wrapper webviews.",
		tags: ["Swift", "Kotlin", "React Native"],
	},
];

export function Services() {
	return (
		<section
			className="section"
			id="services"
			style={{ borderTop: "1px solid var(--border-subtle)" }}
		>
			<div className="container">
				<div
					className="grid-2"
					style={{
						display: "grid",
						gridTemplateColumns: "1fr 2fr",
						gap: 64,
						alignItems: "start",
						marginBottom: 64,
					}}
				>
					<div>
						<div className="eyebrow" style={{ marginBottom: 20 }}>
							INDEX / 01 — WHAT WE DO
						</div>
						<h2
							style={{
								fontSize: 44,
								fontWeight: 500,
								letterSpacing: "-0.025em",
								lineHeight: 1.05,
							}}
						>
							A product lab and a studio, in one.
						</h2>
					</div>
					<p
						style={{
							fontSize: 18,
							color: "var(--fg-muted)",
							lineHeight: 1.5,
							maxWidth: "56ch",
							paddingTop: 8,
						}}
					>
						We ship our own AI SaaS products, and we take on select client
						engagements. Same team, same standards, same obsession with the
						details.
					</p>
				</div>

				<div
					className="grid-2"
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(2, 1fr)",
						gap: 16,
						perspective: "1200px",
					}}
				>
					{ITEMS.map((it) => (
						<SpotlightCard
							key={it.n}
							featured={it.featured}
							style={{
								padding: 32,
								background: it.featured
									? "linear-gradient(180deg, rgba(198,255,61,0.06), transparent 60%), var(--surface-2)"
									: "var(--surface-2)",
								borderColor: it.featured
									? "rgba(198,255,61,0.3)"
									: "var(--border)",
								minHeight: 260,
							}}
						>
							<div>
								<div
									style={{
										display: "flex",
										justifyContent: "space-between",
										alignItems: "start",
										marginBottom: 24,
									}}
								>
									<div
										className="eyebrow"
										style={{
											color: it.featured ? "var(--accent)" : "var(--fg-faint)",
										}}
									>
										{it.n} — {it.title.toUpperCase()}
									</div>
									<div
										style={{
											color: it.featured ? "var(--accent)" : "var(--fg-subtle)",
										}}
									>
										<ServiceIcon kind={it.kind} />
									</div>
								</div>
								<h3
									style={{
										fontSize: 28,
										fontWeight: 500,
										letterSpacing: "-0.02em",
										marginBottom: 12,
									}}
								>
									{it.title}
								</h3>
								<p
									style={{
										fontSize: 15,
										color: "var(--fg-muted)",
										lineHeight: 1.55,
										maxWidth: "42ch",
									}}
								>
									{it.blurb}
								</p>
							</div>
							<div
								style={{
									display: "flex",
									gap: 6,
									flexWrap: "wrap",
									marginTop: 24,
								}}
							>
								{it.tags.map((t) => (
									<span key={t} className="tech">
										{t}
									</span>
								))}
							</div>
						</SpotlightCard>
					))}
				</div>
			</div>
		</section>
	);
}
