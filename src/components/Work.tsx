import { Link } from "@tanstack/react-router";
import { PROJECTS } from "@/data/projects";

export function Work() {
	return (
		<section
			id="products"
			className="section"
			style={{ borderTop: "1px solid var(--border-subtle)" }}
		>
			<div className="container">
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "end",
						marginBottom: 48,
						flexWrap: "wrap",
						gap: 16,
					}}
				>
					<div>
						<div className="eyebrow" style={{ marginBottom: 20 }}>
							INDEX / 02 — PRODUCTS &amp; WORK
						</div>
						<h2
							style={{
								fontSize: 44,
								fontWeight: 500,
								letterSpacing: "-0.025em",
							}}
						>
							Things we&apos;re shipping.
						</h2>
					</div>
					<Link
						to="/"
						hash="products"
						className="link-slide"
						style={{
							fontFamily: "var(--font-mono)",
							fontSize: 12,
							letterSpacing: "0.08em",
							textTransform: "uppercase",
							color: "var(--fg-muted)",
						}}
					>
						All projects ↗
					</Link>
				</div>

				<div
					className="grid-2"
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(2, 1fr)",
						gap: 20,
					}}
				>
					{PROJECTS.map((p) => (
						<Link
							key={p.slug}
							to="/project/$slug"
							params={{ slug: p.slug }}
							className="k-card work-card"
							style={{ padding: 0, overflow: "hidden" }}
						>
							<div
								style={{
									aspectRatio: "16/10",
									background: p.hue,
									position: "relative",
									borderBottom: "1px solid var(--border)",
									overflow: "hidden",
								}}
							>
								<div
									className="work-shine"
									style={{
										position: "absolute",
										inset: 0,
										background:
											"radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08), transparent 50%)",
									}}
								/>
								<div
									style={{
										position: "absolute",
										top: 20,
										left: 24,
										fontFamily: "var(--font-mono)",
										fontSize: 10,
										letterSpacing: "0.14em",
										textTransform: "uppercase",
										color: "var(--fg-subtle)",
									}}
								>
									{p.n}
								</div>
								<div
									style={{
										position: "absolute",
										bottom: 24,
										left: 24,
										right: 24,
										display: "flex",
										justifyContent: "space-between",
										alignItems: "end",
									}}
								>
									<div
										style={{
											fontFamily: "var(--font-serif)",
											fontStyle: "italic",
											fontSize: 36,
											color: "rgba(255,255,255,0.8)",
											letterSpacing: "-0.02em",
										}}
									>
										{p.year}
									</div>
									<span
										className="pill"
										style={{
											background: "rgba(0,0,0,0.4)",
											borderColor: "rgba(255,255,255,0.1)",
										}}
									>
										<span
											className="dot"
											style={{
												background:
													p.status === "Live"
														? "var(--success)"
														: "var(--warning)",
											}}
										/>
										{p.status}
									</span>
								</div>
							</div>
							<div style={{ padding: 24 }}>
								<div
									style={{
										display: "flex",
										justifyContent: "space-between",
										alignItems: "baseline",
										marginBottom: 8,
									}}
								>
									<h3
										style={{
											fontSize: 20,
											fontWeight: 500,
											letterSpacing: "-0.015em",
										}}
									>
										{p.title}
									</h3>
									<span className="arr" style={{ color: "var(--fg-subtle)" }}>
										→
									</span>
								</div>
								<div className="eyebrow" style={{ marginBottom: 14 }}>
									{p.kind.toUpperCase()}
								</div>
								<div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
									{p.tags.map((t) => (
										<span key={t} className="tech">
											{t}
										</span>
									))}
								</div>
							</div>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}
