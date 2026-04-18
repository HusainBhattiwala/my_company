const COLUMNS = [
	{ title: "COMPANY", links: ["Products", "Services", "Process", "Careers"] },
	{
		title: "CONTACT",
		links: ["Book a demo", "hello@koveand.co", "Twitter / X", "GitHub"],
	},
	{ title: "LEGAL", links: ["Privacy", "Terms", "Cookies"] },
];

export function Footer() {
	return (
		<footer
			style={{
				borderTop: "1px solid var(--border-subtle)",
				paddingTop: 64,
				paddingBottom: 48,
				background: "var(--surface-1)",
			}}
		>
			<div className="container">
				<div
					className="grid-4"
					style={{
						display: "grid",
						gridTemplateColumns: "2fr 1fr 1fr 1fr",
						gap: 48,
						marginBottom: 64,
					}}
				>
					<div>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								gap: 10,
								marginBottom: 16,
							}}
						>
							<div
								style={{
									width: 32,
									height: 32,
									borderRadius: 7,
									background: "var(--accent)",
									color: "var(--accent-ink)",
									display: "grid",
									placeItems: "center",
									fontFamily: "var(--font-mono)",
									fontWeight: 600,
									fontSize: 14,
								}}
							>
								K
							</div>
							<div
								style={{
									fontSize: 17,
									fontWeight: 500,
									letterSpacing: "-0.015em",
								}}
							>
								Kove
								<span
									style={{
										fontFamily: "var(--font-mono)",
										color: "var(--fg-subtle)",
										fontSize: 12,
										letterSpacing: "0.08em",
										marginLeft: 6,
									}}
								>
									&amp;&nbsp;CO
								</span>
							</div>
						</div>
						<p
							style={{
								fontSize: 13,
								color: "var(--fg-muted)",
								lineHeight: 1.55,
								maxWidth: "36ch",
							}}
						>
							A product studio building AI-native software. Shipping our own,
							partnering on yours.
						</p>
					</div>
					{COLUMNS.map((col) => (
						<div key={col.title}>
							<div
								className="eyebrow"
								style={{ fontSize: 10, marginBottom: 16 }}
							>
								{col.title}
							</div>
							<div
								style={{ display: "flex", flexDirection: "column", gap: 10 }}
							>
								{col.links.map((l) => (
									<a
										key={l}
										className="link-slide"
										style={{ fontSize: 13, color: "var(--fg-muted)" }}
									>
										{l}
									</a>
								))}
							</div>
						</div>
					))}
				</div>
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						paddingTop: 24,
						borderTop: "1px solid var(--border-subtle)",
						flexWrap: "wrap",
						gap: 12,
					}}
				>
					<div
						style={{
							fontFamily: "var(--font-mono)",
							fontSize: 11,
							color: "var(--fg-faint)",
							letterSpacing: "0.08em",
						}}
					>
						© 2026 KOVE &amp; CO · ALL RIGHTS RESERVED
					</div>
					<div
						style={{
							fontFamily: "var(--font-mono)",
							fontSize: 11,
							color: "var(--fg-subtle)",
							letterSpacing: "0.08em",
							display: "flex",
							alignItems: "center",
							gap: 6,
						}}
					>
						<span
							style={{
								width: 6,
								height: 6,
								borderRadius: 999,
								background: "var(--success)",
								boxShadow: "0 0 8px var(--success)",
							}}
						/>
						ALL SYSTEMS NORMAL
					</div>
				</div>
			</div>
		</footer>
	);
}
