import { type ReactNode, useEffect, useState } from "react";
import { OrbitMark } from "./OrbitMark";

const TARGETS = { users: 42000, shipped: 27 };
const DURATION_MS = 1400;

function useCountUp() {
	const [count, setCount] = useState({ users: 0, shipped: 0 });

	useEffect(() => {
		const t0 = performance.now();
		let raf = 0;
		const tick = () => {
			const p = Math.min(1, (performance.now() - t0) / DURATION_MS);
			const eased = 1 - (1 - p) ** 3;
			setCount({
				users: Math.floor(TARGETS.users * eased),
				shipped: Math.floor(TARGETS.shipped * eased),
			});
			if (p < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, []);

	return count;
}

const formatUsers = (n: number) =>
	n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`;

export function Hero({
	onCta,
	onSecondary,
}: {
	onCta: () => void;
	onSecondary: () => void;
}) {
	const count = useCountUp();

	return (
		<section
			id="home"
			className="section"
			style={{
				padding: "120px 0 96px",
				position: "relative",
				overflow: "hidden",
			}}
		>
			<div className="grid-bg" />
			<div className="accent-glow" style={{ top: -180, left: -160 }} />
			<OrbitMark />

			<div className="container" style={{ position: "relative" }}>
				<div
					className="eyebrow"
					style={{
						marginBottom: 28,
						display: "inline-flex",
						alignItems: "center",
						gap: 8,
						padding: "5px 10px 5px 8px",
						border: "1px solid var(--border)",
						borderRadius: 999,
						background: "var(--surface-2)",
						fontSize: 11,
						letterSpacing: "0.12em",
					}}
				>
					<span style={{ position: "relative", width: 6, height: 6 }}>
						<span
							style={{
								position: "absolute",
								inset: 0,
								borderRadius: 999,
								background: "var(--accent)",
								boxShadow: "0 0 8px var(--accent)",
							}}
						/>
						<span
							style={{
								position: "absolute",
								inset: -3,
								borderRadius: 999,
								background: "var(--accent)",
								opacity: 0.4,
								animation: "kove-pulse 2s ease-out infinite",
							}}
						/>
					</span>
					NOW SHIPPING · v2.4
					<span
						style={{
							width: 1,
							height: 10,
							background: "var(--border)",
							margin: "0 2px",
						}}
					/>
					<span style={{ color: "var(--fg-subtle)" }}>APR 2026</span>
				</div>

				<h1
					style={{
						fontFamily: "var(--font-sans)",
						fontSize: "clamp(44px, 6.4vw, 84px)",
						fontWeight: 500,
						lineHeight: 1.02,
						letterSpacing: "-0.035em",
						color: "var(--fg)",
						maxWidth: "16ch",
						marginBottom: 24,
						textWrap: "balance",
					}}
				>
					Software built for{" "}
					<span
						style={{
							fontFamily: "var(--font-serif)",
							fontStyle: "italic",
							fontWeight: 400,
							letterSpacing: "-0.03em",
							position: "relative",
							whiteSpace: "nowrap",
						}}
					>
						what’s next
						<svg
							aria-hidden
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								bottom: -6,
								width: "100%",
								height: 12,
							}}
							viewBox="0 0 400 14"
							preserveAspectRatio="none"
						>
							<path
								d="M0 10 Q100 2, 200 8 T400 6"
								stroke="#c6ff3d"
								strokeWidth="3"
								fill="none"
								strokeLinecap="round"
								style={{
									strokeDasharray: 800,
									strokeDashoffset: 800,
									animation:
										"kove-draw 1.6s 0.8s var(--ease-out-quart) forwards",
								}}
							/>
						</svg>
					</span>
					.
				</h1>

				<p
					style={{
						fontSize: 17,
						color: "var(--fg-muted)",
						maxWidth: 520,
						lineHeight: 1.55,
						letterSpacing: "-0.005em",
						marginBottom: 36,
						textWrap: "pretty",
					}}
				>
					A product studio building AI-powered SaaS, web and mobile apps. We
					ship our own — and partner with founders on theirs.
				</p>

				<div
					style={{
						display: "flex",
						gap: 10,
						flexWrap: "wrap",
						alignItems: "center",
						marginBottom: 80,
					}}
				>
					<button type="button" className="btn btn-primary" onClick={onCta}>
						Book a demo <span className="arrow">→</span>
					</button>
					<button
						type="button"
						className="btn btn-secondary"
						onClick={onSecondary}
					>
						Explore products
					</button>
					<span
						style={{
							marginLeft: 8,
							fontSize: 12,
							color: "var(--fg-subtle)",
							fontFamily: "var(--font-mono)",
							letterSpacing: "0.05em",
						}}
					>
						• No commitment · Reply within 24h
					</span>
				</div>

				<div
					className="grid-4"
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(4, 1fr)",
						gap: 0,
						paddingTop: 32,
						borderTop: "1px solid var(--border-subtle)",
					}}
				>
					<Stat label="ACTIVE USERS" value={formatUsers(count.users)} />
					<Stat label="SHIPPED" value={`${count.shipped}`} accent />
					<Stat label="UPTIME" value="99.98%" />
					<Stat
						label="BACKED BY"
						value={
							<span
								style={{
									fontSize: 14,
									fontWeight: 500,
									lineHeight: 1.3,
									marginTop: 6,
									display: "block",
								}}
							>
								Pre-seed —{" "}
								<span style={{ color: "var(--fg-subtle)" }}>2026</span>
							</span>
						}
						plain
						last
					/>
				</div>
			</div>
		</section>
	);
}

function Stat({
	label,
	value,
	accent,
	plain,
	last,
}: {
	label: string;
	value: ReactNode;
	accent?: boolean;
	plain?: boolean;
	last?: boolean;
}) {
	return (
		<div
			style={{
				padding: last ? "0 0 0 24px" : "0 24px 0 0",
				borderRight: last ? "none" : "1px solid var(--border-subtle)",
			}}
		>
			<div className="eyebrow" style={{ fontSize: 10, marginBottom: 10 }}>
				{label}
			</div>
			{plain ? (
				value
			) : (
				<div
					style={{
						fontFamily: "var(--font-serif)",
						fontStyle: "italic",
						fontSize: 36,
						color: accent ? "var(--accent)" : "var(--fg)",
						letterSpacing: "-0.02em",
						lineHeight: 1,
					}}
				>
					{value}
				</div>
			)}
		</div>
	);
}
