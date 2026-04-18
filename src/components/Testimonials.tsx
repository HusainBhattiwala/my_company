const QUOTES = [
	{
		q: "Kove shipped our voice agent in eight weeks and it handled 40% of our support tickets in the first month. They don't waste time.",
		name: "Maya Chen",
		role: "CEO, Northwind",
		initials: "MC",
	},
	{
		q: "We were burning cash on a dev shop going nowhere. Kove took over, rewrote the core, and had us in beta in six weeks. Night and day.",
		name: "Dara Olofsson",
		role: "Founder, Helium",
		initials: "DO",
	},
	{
		q: "They pitched a smaller version of our AI idea and they were right. It's now the feature everyone signs up for. Rare team.",
		name: "Rahul Iyer",
		role: "CPO, Atlas Labs",
		initials: "RI",
	},
];

export function Testimonials() {
	return (
		<section
			id="testimonials"
			className="section"
			style={{ borderTop: "1px solid var(--border-subtle)" }}
		>
			<div className="container">
				<div className="eyebrow" style={{ marginBottom: 20 }}>
					INDEX / 04 — WHAT TEAMS SAY
				</div>
				<h2
					style={{
						fontSize: 44,
						fontWeight: 500,
						letterSpacing: "-0.025em",
						marginBottom: 56,
						maxWidth: "20ch",
					}}
				>
					Three teams, about the work.
				</h2>
				<div
					className="grid-3"
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(3, 1fr)",
						gap: 16,
					}}
				>
					{QUOTES.map((q) => (
						<div
							key={q.name}
							className="k-card testimonial-card"
							style={{
								padding: 28,
								display: "flex",
								flexDirection: "column",
								gap: 24,
								position: "relative",
								overflow: "hidden",
							}}
						>
							<div
								className="quote-mark"
								style={{
									fontFamily: "var(--font-serif)",
									fontStyle: "italic",
									fontSize: 48,
									lineHeight: 0.8,
									color: "var(--accent)",
									transition: "transform 300ms var(--ease-out-quart)",
								}}
							>
								&ldquo;
							</div>
							<p
								style={{
									fontSize: 16,
									color: "var(--fg)",
									lineHeight: 1.5,
									letterSpacing: "-0.005em",
									flex: 1,
								}}
							>
								{q.q}
							</p>
							<div
								style={{
									display: "flex",
									alignItems: "center",
									gap: 12,
									paddingTop: 16,
									borderTop: "1px solid var(--border-subtle)",
								}}
							>
								<div
									style={{
										width: 36,
										height: 36,
										borderRadius: 999,
										background: "var(--surface-4)",
										border: "1px solid var(--border)",
										display: "grid",
										placeItems: "center",
										fontFamily: "var(--font-mono)",
										fontSize: 11,
										fontWeight: 500,
										color: "var(--fg)",
									}}
								>
									{q.initials}
								</div>
								<div>
									<div
										style={{
											fontSize: 13,
											fontWeight: 500,
											color: "var(--fg)",
										}}
									>
										{q.name}
									</div>
									<div className="eyebrow" style={{ fontSize: 10 }}>
										{q.role.toUpperCase()}
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
