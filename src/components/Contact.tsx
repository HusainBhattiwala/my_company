import { useState } from "react";

type Budget = "<$20k" | "$20–50k" | "$50–100k" | "$100k+";
const BUDGETS: Budget[] = ["<$20k", "$20–50k", "$50–100k", "$100k+"];

type Form = {
	name: string;
	email: string;
	brief: string;
	budget: Budget | "";
};

const EMPTY: Form = { name: "", email: "", brief: "", budget: "" };

export function Contact() {
	const [form, setForm] = useState<Form>(EMPTY);
	const [sent, setSent] = useState(false);

	const set = <K extends keyof Form>(key: K, value: Form[K]) =>
		setForm((f) => ({ ...f, [key]: value }));

	return (
		<section
			id="contact"
			className="section"
			style={{
				borderTop: "1px solid var(--border-subtle)",
				position: "relative",
				overflow: "hidden",
			}}
		>
			<div
				className="accent-glow"
				style={{ bottom: -300, left: "30%", opacity: 0.6 }}
			/>
			<div className="container" style={{ position: "relative" }}>
				<div
					className="grid-2"
					style={{
						display: "grid",
						gridTemplateColumns: "5fr 7fr",
						gap: 64,
						alignItems: "start",
					}}
				>
					<div>
						<div className="eyebrow" style={{ marginBottom: 20 }}>
							INDEX / 06 — CONTACT
						</div>
						<h2
							style={{
								fontSize: 44,
								fontWeight: 500,
								letterSpacing: "-0.025em",
								marginBottom: 24,
							}}
						>
							Let&apos;s build together.
						</h2>
						<p
							style={{
								fontSize: 16,
								color: "var(--fg-muted)",
								lineHeight: 1.55,
								marginBottom: 40,
								maxWidth: "42ch",
							}}
						>
							Book a demo of our products, or tell us about yours. We reply
							within one business day — every time.
						</p>
						<div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
							{[
								{ label: "EMAIL", value: "hello@koveand.co" },
								{ label: "CALL", value: "+92 300 000 0000" },
								{ label: "BASED", value: "Karachi · Available worldwide" },
							].map((row) => (
								<div
									key={row.label}
									style={{
										display: "flex",
										justifyContent: "space-between",
										padding: "14px 16px",
										border: "1px solid var(--border)",
										borderRadius: "var(--radius-sm)",
										background: "var(--surface-1)",
									}}
								>
									<span className="eyebrow" style={{ fontSize: 10 }}>
										{row.label}
									</span>
									<span
										style={{
											fontFamily: "var(--font-mono)",
											fontSize: 13,
											color: "var(--fg)",
										}}
									>
										{row.value}
									</span>
								</div>
							))}
						</div>
					</div>

					<div className="k-card" style={{ padding: 32 }}>
						{sent ? (
							<div style={{ padding: "48px 0", textAlign: "center" }}>
								<div
									style={{
										fontFamily: "var(--font-serif)",
										fontStyle: "italic",
										fontSize: 64,
										color: "var(--accent)",
										lineHeight: 1,
										marginBottom: 16,
									}}
								>
									✓
								</div>
								<h3
									style={{
										fontSize: 22,
										fontWeight: 500,
										letterSpacing: "-0.015em",
										marginBottom: 8,
									}}
								>
									Brief received.
								</h3>
								<p style={{ color: "var(--fg-muted)", fontSize: 14 }}>
									We&apos;ll get back to you within one business day.
								</p>
							</div>
						) : (
							<form
								onSubmit={(e) => {
									e.preventDefault();
									setSent(true);
								}}
							>
								<div
									className="grid-2"
									style={{
										display: "grid",
										gridTemplateColumns: "1fr 1fr",
										gap: 16,
										marginBottom: 16,
									}}
								>
									<label>
										<div
											className="eyebrow"
											style={{ fontSize: 10, marginBottom: 6 }}
										>
											NAME
										</div>
										<input
											className="k-input"
											placeholder="Your name"
											value={form.name}
											onChange={(e) => set("name", e.target.value)}
											autoComplete="name"
										/>
									</label>
									<label>
										<div
											className="eyebrow"
											style={{ fontSize: 10, marginBottom: 6 }}
										>
											EMAIL
										</div>
										<input
											className="k-input"
											type="email"
											placeholder="you@company.com"
											value={form.email}
											onChange={(e) => set("email", e.target.value)}
											autoComplete="email"
										/>
									</label>
								</div>
								<label style={{ display: "block", marginBottom: 16 }}>
									<div
										className="eyebrow"
										style={{ fontSize: 10, marginBottom: 6 }}
									>
										BRIEF
									</div>
									<textarea
										className="k-input"
										placeholder="What are you building? What's the timeline?"
										value={form.brief}
										onChange={(e) => set("brief", e.target.value)}
										style={{ minHeight: 120 }}
									/>
								</label>
								<fieldset style={{ marginBottom: 24, border: 0, padding: 0 }}>
									<div
										className="eyebrow"
										style={{ fontSize: 10, marginBottom: 10 }}
									>
										BUDGET
									</div>
									<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
										{BUDGETS.map((b) => {
											const active = form.budget === b;
											return (
												<button
													key={b}
													type="button"
													onClick={() => set("budget", b)}
													style={{
														padding: "8px 14px",
														borderRadius: 999,
														border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
														background: active
															? "rgba(198,255,61,0.08)"
															: "var(--surface-3)",
														color: active ? "var(--accent)" : "var(--fg-muted)",
														fontFamily: "var(--font-mono)",
														fontSize: 11,
														letterSpacing: "0.08em",
														cursor: "pointer",
														transition: "all 120ms var(--ease-out-quart)",
													}}
												>
													{b}
												</button>
											);
										})}
									</div>
								</fieldset>
								<button
									type="submit"
									className="btn btn-primary btn-lg"
									style={{ width: "100%", justifyContent: "center" }}
								>
									Send brief <span className="arrow">→</span>
								</button>
								<p
									style={{
										marginTop: 14,
										fontSize: 11,
										fontFamily: "var(--font-mono)",
										color: "var(--fg-faint)",
										letterSpacing: "0.08em",
										textAlign: "center",
									}}
								>
									NO MAILING LIST · NO SALES CALLS · JUST ONE REPLY
								</p>
							</form>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
