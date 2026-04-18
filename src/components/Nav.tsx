import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { type CSSProperties, useEffect, useState } from "react";

const ITEMS = [
	{ label: "Products", hash: "products" },
	{ label: "Services", hash: "services" },
	{ label: "Process", hash: "process" },
	{ label: "Company", hash: "company" },
] as const;

const SCROLL_THRESHOLD = 32;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const linkBase: CSSProperties = {
	padding: "6px 12px",
	fontFamily: "var(--font-mono)",
	fontSize: 11,
	textTransform: "uppercase",
	letterSpacing: "0.14em",
	borderRadius: 999,
	cursor: "pointer",
	transition: `all 120ms ${EASE}`,
};

function scrollToId(id: string) {
	const el = document.getElementById(id);
	if (!el) return;
	const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
	window.scrollTo({ top: y, behavior: "smooth" });
}

function useScrolled(threshold: number) {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		let ticking = false;
		const update = () => {
			setScrolled(window.scrollY > threshold);
			ticking = false;
		};
		const onScroll = () => {
			if (!ticking) {
				requestAnimationFrame(update);
				ticking = true;
			}
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [threshold]);

	return scrolled;
}

export function Nav({ activeHash }: { activeHash?: string }) {
	const router = useRouter();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const isHome = pathname === "/";
	const [hovered, setHovered] = useState<string | null>(null);
	const scrolled = useScrolled(SCROLL_THRESHOLD);
	// On non-home routes (no hero) always show the compact pill
	const compact = scrolled || !isHome;

	const handleNav = (hash: string) => {
		const onHome = router.state.location.pathname === "/";
		if (onHome) {
			scrollToId(hash);
		} else {
			router.navigate({ to: "/", hash }).then(() => {
				requestAnimationFrame(() => scrollToId(hash));
			});
		}
	};

	return (
		<header
			style={{
				position: "fixed",
				top: 0,
				left: 0,
				right: 0,
				zIndex: 50,
				display: "flex",
				justifyContent: "center",
				padding: compact ? "16px 16px 0" : "0",
				pointerEvents: "none",
				transition: `padding 320ms ${EASE}`,
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 28,
					width: compact ? "calc(100% - 32px)" : "100%",
					maxWidth: compact ? 960 : 1200,
					height: compact ? 56 : 64,
					padding: compact ? "0 8px 0 16px" : "0 28px",
					background: compact ? "rgba(13, 15, 18, 0.72)" : "transparent",
					backdropFilter: compact ? "blur(16px) saturate(160%)" : "none",
					WebkitBackdropFilter: compact ? "blur(16px) saturate(160%)" : "none",
					border: compact ? "1px solid var(--border)" : "1px solid transparent",
					borderBottom: compact
						? "1px solid var(--border)"
						: "1px solid transparent",
					borderRadius: compact ? 999 : 0,
					boxShadow: compact
						? "0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 32px -16px rgba(0,0,0,0.6)"
						: "none",
					transition: [
						`height 320ms ${EASE}`,
						`max-width 320ms ${EASE}`,
						`width 320ms ${EASE}`,
						`padding 320ms ${EASE}`,
						`border-radius 320ms ${EASE}`,
						`border-color 320ms ${EASE}`,
						`background 320ms ${EASE}`,
						`box-shadow 320ms ${EASE}`,
						`backdrop-filter 320ms ${EASE}`,
					].join(", "),
					pointerEvents: "auto",
				}}
			>
				<Link
					to="/"
					style={{
						display: "flex",
						alignItems: "center",
						gap: 10,
						textDecoration: "none",
					}}
					aria-label="Kove & Co — home"
				>
					<div
						style={{
							width: compact ? 26 : 28,
							height: compact ? 26 : 28,
							borderRadius: 7,
							background: "var(--accent)",
							color: "var(--accent-ink)",
							display: "grid",
							placeItems: "center",
							fontFamily: "var(--font-mono)",
							fontWeight: 600,
							fontSize: 13,
							transition: `width 320ms ${EASE}, height 320ms ${EASE}`,
						}}
					>
						K
					</div>
					<div
						style={{
							fontSize: compact ? 14 : 15,
							fontWeight: 500,
							letterSpacing: "-0.015em",
							color: "var(--fg)",
							transition: `font-size 320ms ${EASE}`,
						}}
					>
						Kove
						<span
							style={{
								fontFamily: "var(--font-mono)",
								color: "var(--fg-subtle)",
								fontSize: 11,
								letterSpacing: "0.08em",
								marginLeft: 6,
							}}
						>
							&amp;&nbsp;CO
						</span>
					</div>
				</Link>

				<nav
					style={{ display: "flex", gap: compact ? 2 : 4 }}
					className="hide-mobile"
					aria-label="Primary"
				>
					{ITEMS.map((it) => {
						const active = activeHash === it.hash;
						const isHovered = hovered === it.hash;
						const color =
							active || isHovered ? "var(--fg)" : "var(--fg-subtle)";
						const background =
							active || isHovered ? "var(--surface-2)" : "transparent";
						return (
							<button
								key={it.hash}
								type="button"
								onClick={() => handleNav(it.hash)}
								onMouseEnter={() => setHovered(it.hash)}
								onMouseLeave={() => setHovered(null)}
								style={{ ...linkBase, color, background, border: "none" }}
							>
								{it.label}
							</button>
						);
					})}
				</nav>

				<button
					type="button"
					className="btn btn-primary"
					style={{
						padding: compact ? "6px 14px" : "8px 14px",
						fontSize: 13,
						borderRadius: 999,
						transition: `padding 320ms ${EASE}`,
					}}
					onClick={() => handleNav("contact")}
				>
					Book a demo <span className="arrow">→</span>
				</button>
			</div>
		</header>
	);
}
