const STEPS = [
	{
		n: "01",
		t: "Discover",
		b: "We scope your idea in a week. Fixed price, honest timeline, clear deliverables — before any code is written.",
	},
	{
		n: "02",
		t: "Build",
		b: "Weekly demos, preview URLs, GitHub access from day one. You watch your product take shape in real time.",
	},
	{
		n: "03",
		t: "Launch",
		b: "Clean repo, full docs, 30 days of support. Handoff to your team, or stay on with us for ongoing growth.",
	},
];

export function Process() {
	return (
		<section
			id="process"
			className="section"
			style={{ borderTop: "1px solid var(--border-subtle)" }}
		>
			<div className="container">
				<div className="eyebrow" style={{ marginBottom: 20 }}>
					INDEX / 03 — PROCESS
				</div>
				<h2
					style={{
						fontSize: 44,
						fontWeight: 500,
						letterSpacing: "-0.025em",
						marginBottom: 64,
						maxWidth: "18ch",
					}}
				>
					Three phases. No surprises.
				</h2>
				<div
					className="grid-3"
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(3, 1fr)",
						gap: 24,
						position: "relative",
					}}
				>
					<svg
						aria-hidden
						style={{
							position: "absolute",
							top: 24,
							left: 24,
							right: 24,
							width: "calc(100% - 48px)",
							height: 2,
							overflow: "visible",
						}}
						preserveAspectRatio="none"
						viewBox="0 0 100 2"
					>
						<path
							d="M0 1 L100 1"
							stroke="var(--border-subtle)"
							strokeWidth="0.3"
						/>
						<path
							d="M0 1 L100 1"
							stroke="var(--accent)"
							strokeWidth="0.3"
							className="process-line"
						/>
					</svg>
					{STEPS.map((s) => (
						<div
							key={s.n}
							className="process-step"
							style={{ position: "relative", paddingTop: 64 }}
						>
							<div
								className="process-node"
								style={{
									position: "absolute",
									top: 0,
									left: 0,
									width: 48,
									height: 48,
									borderRadius: 999,
									background: "var(--surface-0)",
									border: "1px solid var(--border-strong)",
									display: "grid",
									placeItems: "center",
									fontFamily: "var(--font-mono)",
									fontSize: 12,
									fontWeight: 500,
									color: "var(--fg)",
									letterSpacing: "0.05em",
									transition: "all 240ms var(--ease-out-quart)",
								}}
							>
								{s.n}
							</div>
							<h3
								style={{
									fontSize: 22,
									fontWeight: 500,
									letterSpacing: "-0.015em",
									marginBottom: 10,
								}}
							>
								{s.t}
							</h3>
							<p
								style={{
									fontSize: 14,
									color: "var(--fg-muted)",
									lineHeight: 1.55,
								}}
							>
								{s.b}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
