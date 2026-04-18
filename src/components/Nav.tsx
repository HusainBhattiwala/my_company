import { Link, useRouter } from "@tanstack/react-router";
import { type CSSProperties, useState } from "react";

const ITEMS = [
	{ label: "Products", hash: "products" },
	{ label: "Services", hash: "services" },
	{ label: "Process", hash: "process" },
	{ label: "Company", hash: "company" },
] as const;

const linkBase: CSSProperties = {
	padding: "6px 12px",
	fontFamily: "var(--font-mono)",
	fontSize: 11,
	textTransform: "uppercase",
	letterSpacing: "0.14em",
	borderRadius: 6,
	cursor: "pointer",
	transition: "all 120ms var(--ease-out-quart)",
};

function scrollToId(id: string) {
	const el = document.getElementById(id);
	if (!el) return;
	const y = el.getBoundingClientRect().top + window.pageYOffset - 64;
	window.scrollTo({ top: y, behavior: "smooth" });
}

export function Nav({ activeHash }: { activeHash?: string }) {
	const router = useRouter();
	const [hovered, setHovered] = useState<string | null>(null);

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
				position: "sticky",
				top: 0,
				zIndex: 50,
				background: "rgba(8, 9, 11, 0.72)",
				backdropFilter: "blur(12px)",
				WebkitBackdropFilter: "blur(12px)",
				borderBottom: "1px solid var(--border)",
			}}
		>
			<div
				className="container"
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					height: 64,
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
							width: 28,
							height: 28,
							borderRadius: 7,
							background: "var(--accent)",
							color: "var(--accent-ink)",
							display: "grid",
							placeItems: "center",
							fontFamily: "var(--font-mono)",
							fontWeight: 600,
							fontSize: 13,
						}}
					>
						K
					</div>
					<div
						style={{
							fontSize: 15,
							fontWeight: 500,
							letterSpacing: "-0.015em",
							color: "var(--fg)",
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
					style={{ display: "flex", gap: 4 }}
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
					style={{ padding: "8px 14px", fontSize: 13 }}
					onClick={() => handleNav("contact")}
				>
					Book a demo <span className="arrow">→</span>
				</button>
			</div>
		</header>
	);
}
