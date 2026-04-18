import { Link } from "@tanstack/react-router";
import type { Project } from "@/data/projects";
import { findProject } from "@/data/projects";

export function ProjectDetail({ project }: { project: Project }) {
	const next = findProject(project.nextSlug);

	return (
		<div>
			<section
				className="section"
				style={{
					paddingTop: 128,
					paddingBottom: 48,
					position: "relative",
					overflow: "hidden",
				}}
			>
				<div className="grid-bg" />
				<div className="container" style={{ position: "relative" }}>
					<Link
						to="/"
						hash="products"
						style={{
							fontFamily: "var(--font-mono)",
							fontSize: 11,
							letterSpacing: "0.14em",
							textTransform: "uppercase",
							color: "var(--fg-subtle)",
							display: "inline-flex",
							alignItems: "center",
							gap: 8,
							marginBottom: 48,
						}}
					>
						<span
							style={{ display: "inline-block", transform: "rotate(180deg)" }}
						>
							→
						</span>
						All work
					</Link>

					<div
						className="grid-2"
						style={{
							display: "grid",
							gridTemplateColumns: "3fr 2fr",
							gap: 64,
							alignItems: "end",
							marginBottom: 48,
						}}
					>
						<div>
							<div className="eyebrow" style={{ marginBottom: 20 }}>
								CASE {project.n} — {project.kind.toUpperCase()}
							</div>
							<h1
								style={{
									fontSize: 64,
									fontWeight: 500,
									letterSpacing: "-0.03em",
									lineHeight: 1.02,
								}}
							>
								{project.title}
							</h1>
						</div>
						<div
							style={{
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: 16,
								paddingBottom: 8,
							}}
						>
							{[
								["YEAR", project.year],
								["TIMELINE", project.timeline],
								["TEAM", project.team],
								["STATUS", project.status],
							].map(([k, v]) => (
								<div key={k}>
									<div
										className="eyebrow"
										style={{ fontSize: 10, marginBottom: 4 }}
									>
										{k}
									</div>
									<div
										style={{
											fontSize: 15,
											color: "var(--fg)",
											fontFamily: "var(--font-mono)",
										}}
									>
										{v}
									</div>
								</div>
							))}
						</div>
					</div>

					<div
						style={{
							aspectRatio: "16/9",
							background: project.hue,
							borderRadius: "var(--radius-lg)",
							border: "1px solid var(--border)",
							position: "relative",
							overflow: "hidden",
							marginBottom: 56,
						}}
					>
						<div
							style={{
								position: "absolute",
								inset: 0,
								background:
									"radial-gradient(circle at 20% 20%, rgba(255,255,255,0.06), transparent 50%)",
							}}
						/>
						<div
							style={{
								position: "absolute",
								bottom: 28,
								left: 32,
								fontFamily: "var(--font-serif)",
								fontStyle: "italic",
								fontSize: 88,
								color: "rgba(255,255,255,0.35)",
								letterSpacing: "-0.03em",
								lineHeight: 1,
							}}
						>
							{project.year}
						</div>
						<div
							style={{
								position: "absolute",
								top: 28,
								right: 32,
								display: "flex",
								gap: 8,
								flexWrap: "wrap",
							}}
						>
							{project.tags.map((t) => (
								<span
									key={t}
									className="tech"
									style={{ background: "rgba(0,0,0,0.4)" }}
								>
									{t}
								</span>
							))}
						</div>
					</div>
				</div>
			</section>

			<section
				className="section"
				style={{
					paddingTop: 48,
					paddingBottom: 96,
					borderTop: "1px solid var(--border-subtle)",
				}}
			>
				<div className="container">
					<div
						className="grid-2"
						style={{
							display: "grid",
							gridTemplateColumns: "1fr 2fr",
							gap: 64,
						}}
					>
						<div>
							<div className="eyebrow" style={{ marginBottom: 20 }}>
								BRIEF
							</div>
							<p
								style={{
									fontSize: 20,
									color: "var(--fg)",
									lineHeight: 1.4,
									letterSpacing: "-0.01em",
								}}
							>
								{project.brief}
							</p>
						</div>
						<div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
							{project.sections.map((s) => (
								<div key={s.h}>
									<h3
										style={{
											fontSize: 24,
											fontWeight: 500,
											letterSpacing: "-0.02em",
											marginBottom: 12,
										}}
									>
										{s.h}
									</h3>
									<p
										style={{
											fontSize: 16,
											color: "var(--fg-muted)",
											lineHeight: 1.6,
											maxWidth: "62ch",
										}}
									>
										{s.b}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{next && (
				<section
					className="section"
					style={{
						borderTop: "1px solid var(--border-subtle)",
						paddingTop: 96,
						paddingBottom: 96,
					}}
				>
					<div className="container" style={{ textAlign: "center" }}>
						<div className="eyebrow" style={{ marginBottom: 20 }}>
							NEXT →
						</div>
						<h2
							style={{
								fontSize: 56,
								fontWeight: 500,
								letterSpacing: "-0.03em",
								marginBottom: 32,
								lineHeight: 1.02,
							}}
						>
							{next.title}
						</h2>
						<Link
							to="/project/$slug"
							params={{ slug: next.slug }}
							className="btn btn-secondary btn-lg"
						>
							See next case <span className="arrow">→</span>
						</Link>
					</div>
				</section>
			)}
		</div>
	);
}
