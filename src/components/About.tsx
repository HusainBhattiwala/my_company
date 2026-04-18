const STATS = [
	{ n: "02", l: "PRODUCTS LIVE" },
	{ n: "12", l: "CLIENTS SHIPPED" },
	{ n: "42k", l: "ACTIVE USERS" },
	{ n: "2026", l: "FOUNDED" },
];

const VALUES = [
	{
		n: "01",
		h: "Ship or don't talk.",
		b: "We measure the company by what's running in production, not what's in a pitch deck.",
	},
	{
		n: "02",
		h: "Small team, real craft.",
		b: "We stay small on purpose. Every person here builds. Every line of code gets read twice.",
	},
	{
		n: "03",
		h: "Honest, always.",
		b: "If your idea is bad, we'll say so. If we can't hit a date, we'll tell you early. Straight talk, both ways.",
	},
];

export function About() {
	return (
		<section
			id="company"
			className="section"
			style={{ borderTop: "1px solid var(--border-subtle)" }}
		>
			<div className="container">
				<div
					className="grid-2"
					style={{
						display: "grid",
						gridTemplateColumns: "1fr 2fr",
						gap: 64,
						marginBottom: 64,
					}}
				>
					<div>
						<div className="eyebrow" style={{ marginBottom: 20 }}>
							INDEX / 05 — COMPANY
						</div>
						<h2
							style={{
								fontSize: 44,
								fontWeight: 500,
								letterSpacing: "-0.025em",
								lineHeight: 1.05,
							}}
						>
							A product studio,
							<br />
							built for ambition.
						</h2>
					</div>
					<p
						style={{
							fontSize: 18,
							color: "var(--fg-muted)",
							lineHeight: 1.5,
							paddingTop: 8,
							maxWidth: "56ch",
						}}
					>
						Kove &amp; Co was founded in 2026 to build the AI-native software
						tools we couldn&apos;t find anywhere else — and to help a small
						number of founders build theirs. We&apos;re small by design. We pick
						our bets carefully. We ship.
					</p>
				</div>

				<div
					className="grid-4"
					style={{
						padding: "48px 0",
						borderTop: "1px solid var(--border-subtle)",
						borderBottom: "1px solid var(--border-subtle)",
						display: "grid",
						gridTemplateColumns: "repeat(4, 1fr)",
						gap: 32,
					}}
				>
					{STATS.map((s) => (
						<div key={s.l}>
							<div
								style={{
									fontFamily: "var(--font-serif)",
									fontStyle: "italic",
									fontSize: 72,
									lineHeight: 0.9,
									color: "var(--fg)",
									letterSpacing: "-0.03em",
									marginBottom: 12,
								}}
							>
								{s.n}
							</div>
							<div className="eyebrow" style={{ fontSize: 10 }}>
								{s.l}
							</div>
						</div>
					))}
				</div>

				<div
					className="grid-3"
					style={{ marginTop: 56, display: "flex", gap: 16, flexWrap: "wrap" }}
				>
					{VALUES.map((v) => (
						<div
							key={v.n}
							className="k-card"
							style={{ padding: 28, flex: 1, minWidth: 280 }}
						>
							<div
								className="eyebrow"
								style={{ marginBottom: 14, color: "var(--accent)" }}
							>
								● VALUES / {v.n}
							</div>
							<h3
								style={{
									fontSize: 22,
									fontWeight: 500,
									letterSpacing: "-0.015em",
									marginBottom: 10,
								}}
							>
								{v.h}
							</h3>
							<p
								style={{
									fontSize: 14,
									color: "var(--fg-muted)",
									lineHeight: 1.55,
								}}
							>
								{v.b}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
