export function OrbitMark() {
	return (
		<div
			aria-hidden
			className="hide-mobile"
			style={{
				position: "absolute",
				top: "50%",
				right: 180,
				width: 440,
				height: 440,
				transform: "translateY(-50%)",
				pointerEvents: "none",
			}}
		>
			<svg width="440" height="440" viewBox="0 0 440 440">
				<defs>
					<radialGradient id="k-sphere" cx="35%" cy="30%" r="75%">
						<stop offset="0%" stopColor="#1a1d22" />
						<stop offset="55%" stopColor="#0e1013" />
						<stop offset="100%" stopColor="#08090b" />
					</radialGradient>
					<radialGradient id="k-highlight" cx="30%" cy="25%" r="40%">
						<stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
						<stop offset="100%" stopColor="rgba(255,255,255,0)" />
					</radialGradient>
					<radialGradient id="k-accent" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stopColor="#c6ff3d" stopOpacity="0.55" />
						<stop offset="60%" stopColor="#c6ff3d" stopOpacity="0.08" />
						<stop offset="100%" stopColor="#c6ff3d" stopOpacity="0" />
					</radialGradient>
					<linearGradient id="k-ring" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0%" stopColor="#c6ff3d" stopOpacity="0.9" />
						<stop offset="50%" stopColor="#c6ff3d" stopOpacity="0.2" />
						<stop offset="100%" stopColor="#c6ff3d" stopOpacity="0" />
					</linearGradient>
				</defs>

				<circle cx="220" cy="220" r="200" fill="url(#k-accent)" />

				<g fill="none" stroke="rgba(255,255,255,0.06)">
					<ellipse cx="220" cy="220" rx="190" ry="54" />
					<ellipse
						cx="220"
						cy="220"
						rx="190"
						ry="54"
						transform="rotate(60 220 220)"
					/>
					<ellipse
						cx="220"
						cy="220"
						rx="190"
						ry="54"
						transform="rotate(-60 220 220)"
					/>
				</g>

				<circle
					cx="220"
					cy="220"
					r="140"
					fill="url(#k-sphere)"
					stroke="rgba(255,255,255,0.08)"
					strokeWidth="1"
				/>

				<g
					style={{
						transformOrigin: "220px 220px",
						animation: "k-spin 16s linear infinite",
					}}
				>
					<circle
						cx="220"
						cy="220"
						r="140"
						fill="none"
						stroke="url(#k-ring)"
						strokeWidth="1.5"
						strokeDasharray="60 240"
					/>
				</g>
				<g
					style={{
						transformOrigin: "220px 220px",
						animation: "k-spin-rev 24s linear infinite",
					}}
				>
					<circle
						cx="220"
						cy="220"
						r="128"
						fill="none"
						stroke="rgba(198,255,61,0.25)"
						strokeWidth="1"
						strokeDasharray="2 10"
					/>
				</g>

				<circle
					cx="220"
					cy="220"
					r="140"
					fill="url(#k-highlight)"
					opacity="0.7"
				/>

				<text
					x="220"
					y="248"
					textAnchor="middle"
					fontFamily="ui-sans-serif, 'Geist', 'Inter', system-ui"
					fontSize="120"
					fontWeight="500"
					letterSpacing="-5"
					fill="#ffffff"
					style={{ mixBlendMode: "screen" }}
				>
					K
				</text>

				<circle
					cx="298"
					cy="248"
					r="5"
					fill="#c6ff3d"
					style={{ filter: "drop-shadow(0 0 6px #c6ff3d)" }}
				/>

				<g
					fontFamily="ui-monospace, 'JetBrains Mono', Menlo, monospace"
					fontSize="10"
					fill="rgba(255,255,255,0.4)"
					letterSpacing="1.5"
				>
					<text x="20" y="24">
						KOVE / CORE
					</text>
					<text x="420" y="24" textAnchor="end">
						v2.4.0
					</text>
					<text x="20" y="425">
						● ONLINE
					</text>
					<text x="420" y="425" textAnchor="end">
						APR 2026
					</text>
				</g>
			</svg>
		</div>
	);
}
