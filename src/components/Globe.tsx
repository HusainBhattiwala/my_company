import { useEffect, useRef, useState } from "react";

const ACCENT = "#c6ff3d";

type City = { name: string; lat: number; lng: number };

const CITIES: Record<string, City> = {
	india: { name: "Mumbai", lat: 19.08, lng: 72.88 },
	dubai: { name: "Dubai", lat: 25.2, lng: 55.27 },
	uk: { name: "London", lat: 51.51, lng: -0.13 },
	usa: { name: "New York", lat: 40.71, lng: -74.01 },
	africa: { name: "Lagos", lat: 6.52, lng: 3.38 },
};

// Short-to-medium arcs that stay on the visible hemisphere — clean, no over-the-pole loops
const CONNECTIONS: Array<[keyof typeof CITIES, keyof typeof CITIES]> = [
	["india", "dubai"],
	["dubai", "uk"],
	["uk", "usa"],
	["uk", "africa"],
	["africa", "dubai"],
];

type PolygonsFn = (data: unknown[]) => unknown;

export function Globe({ size = 460 }: { size?: number }) {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const [ready, setReady] = useState(false);

	useEffect(() => {
		if (!containerRef.current) return;
		const container = containerRef.current;
		let disposed = false;
		let cleanup: (() => void) | undefined;

		(async () => {
			const [
				{
					Scene,
					PerspectiveCamera,
					WebGLRenderer,
					Color,
					AmbientLight,
					DirectionalLight,
					PointLight,
					Fog,
				},
				{ OrbitControls },
				{ default: ThreeGlobe },
				{ feature },
				worldAtlas,
			] = await Promise.all([
				import("three"),
				import("three/addons/controls/OrbitControls.js"),
				import("three-globe"),
				import("topojson-client"),
				import("world-atlas/countries-110m.json"),
			]);

			if (disposed) return;

			// ---- Scene ----------------------------------------------------------
			const scene = new Scene();
			scene.fog = new Fog(0x08090b, 400, 2200);

			const camera = new PerspectiveCamera(50, 1, 180, 1800);
			camera.position.set(0, 0, 360);

			const renderer = new WebGLRenderer({
				antialias: true,
				alpha: true,
				powerPreference: "high-performance",
			});
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
			renderer.setSize(size, size, false);
			renderer.setClearColor(0x000000, 0);
			container.appendChild(renderer.domElement);

			const canvas = renderer.domElement;
			canvas.style.width = "100%";
			canvas.style.height = "100%";
			canvas.style.cursor = "grab";
			canvas.style.touchAction = "none";
			canvas.addEventListener("pointerdown", () => {
				canvas.style.cursor = "grabbing";
			});
			canvas.addEventListener("pointerup", () => {
				canvas.style.cursor = "grab";
			});
			canvas.addEventListener("pointerleave", () => {
				canvas.style.cursor = "grab";
			});

			// ---- Continents (hex-dot mesh) -------------------------------------
			const countriesGeo = feature(
				worldAtlas as never,
				// biome-ignore lint/suspicious/noExplicitAny: topojson typing
				(worldAtlas as any).objects.countries,
			) as { features?: unknown[] };
			const polygons = Array.isArray(countriesGeo.features)
				? countriesGeo.features
				: [countriesGeo];

			// ---- Network data --------------------------------------------------
			const cityList = Object.values(CITIES);

			const arcs = CONNECTIONS.map(([aKey, bKey]) => {
				const a = CITIES[aKey];
				const b = CITIES[bKey];
				return {
					startLat: a.lat,
					startLng: a.lng,
					endLat: b.lat,
					endLng: b.lng,
				};
			});

			const rings = cityList.map((c) => ({
				lat: c.lat,
				lng: c.lng,
				maxR: 3.5,
				propagationSpeed: 1.6,
				repeatPeriod: 1800,
			}));

			const points = cityList.map((c) => ({
				lat: c.lat,
				lng: c.lng,
				size: 0.9,
			}));

			// ---- Globe ---------------------------------------------------------
			const globe = new ThreeGlobe({ animateIn: true })
				.showGlobe(true)
				.showAtmosphere(true)
				.atmosphereColor(ACCENT)
				.atmosphereAltitude(0.08);

			// Country polygons — subtle fill + crisp lime outline
			(globe as unknown as { polygonsData: PolygonsFn }).polygonsData(polygons);
			// biome-ignore lint/suspicious/noExplicitAny: fluent three-globe builder
			(globe as any)
				.polygonCapColor(() => "rgba(198, 255, 61, 0.06)")
				.polygonSideColor(() => "rgba(198, 255, 61, 0)")
				.polygonStrokeColor(() => "rgba(198, 255, 61, 0.65)")
				.polygonAltitude(0.008);

			// Network arcs — thin, low, static connection lines
			// biome-ignore lint/suspicious/noExplicitAny: fluent three-globe builder
			(globe as any)
				.arcsData(arcs)
				.arcColor(() => "rgba(198, 255, 61, 0.85)")
				.arcStroke(0.3)
				.arcAltitude(0.15)
				.arcDashLength(1)
				.arcDashGap(0)
				.arcDashAnimateTime(0);

			// Pulse rings at each node
			// biome-ignore lint/suspicious/noExplicitAny: fluent three-globe builder
			(globe as any)
				.ringsData(rings)
				.ringColor(() => ACCENT)
				.ringMaxRadius("maxR")
				.ringPropagationSpeed("propagationSpeed")
				.ringRepeatPeriod("repeatPeriod");

			// Accent dots at each node
			// biome-ignore lint/suspicious/noExplicitAny: fluent three-globe builder
			(globe as any)
				.pointsData(points)
				.pointColor(() => ACCENT)
				.pointAltitude(0.015)
				.pointRadius("size");

			// Matte dark globe surface — no gloss, no specular highlights
			// biome-ignore lint/suspicious/noExplicitAny: three-globe material access
			const globeMaterial = (globe as any).globeMaterial();
			globeMaterial.color = new Color(0x0a0c0f);
			globeMaterial.emissive = new Color(0x000000);
			globeMaterial.shininess = 0;
			if (globeMaterial.specular) {
				globeMaterial.specular = new Color(0x000000);
			}
			globeMaterial.opacity = 1;
			globeMaterial.transparent = false;

			scene.add(globe);

			// ---- Lighting (soft, low-contrast) --------------------------------
			scene.add(new AmbientLight(0xffffff, 0.6));
			const keyLight = new DirectionalLight(0xffffff, 0.35);
			keyLight.position.set(-1, 1, 1);
			scene.add(keyLight);
			const rimLight = new PointLight(0xc6ff3d, 0.35, 800);
			rimLight.position.set(-220, 140, 220);
			scene.add(rimLight);

			// ---- Controls ------------------------------------------------------
			const controls = new OrbitControls(camera, canvas);
			controls.enableDamping = true;
			controls.dampingFactor = 0.08;
			controls.rotateSpeed = 0.75;
			controls.enableZoom = false;
			controls.enablePan = false;
			controls.autoRotate = true;
			controls.autoRotateSpeed = 0.4;
			controls.minPolarAngle = Math.PI * 0.28;
			controls.maxPolarAngle = Math.PI * 0.72;

			let idleTimer: number | undefined;
			const pauseAutoRotate = () => {
				controls.autoRotate = false;
				if (idleTimer) window.clearTimeout(idleTimer);
				idleTimer = window.setTimeout(() => {
					controls.autoRotate = true;
				}, 2400);
			};
			controls.addEventListener("start", pauseAutoRotate);

			// ---- Resize --------------------------------------------------------
			const resize = () => {
				const rect = container.getBoundingClientRect();
				const s = Math.min(rect.width, rect.height);
				if (s <= 0) return;
				renderer.setSize(s, s, false);
				camera.aspect = 1;
				camera.updateProjectionMatrix();
			};
			resize();
			const ro = new ResizeObserver(resize);
			ro.observe(container);

			// ---- Render loop ---------------------------------------------------
			let raf = 0;
			const loop = () => {
				controls.update();
				renderer.render(scene, camera);
				raf = requestAnimationFrame(loop);
			};
			loop();

			setReady(true);

			cleanup = () => {
				cancelAnimationFrame(raf);
				ro.disconnect();
				controls.dispose();
				renderer.dispose();
				if (canvas.parentElement === container) {
					container.removeChild(canvas);
				}
				if (idleTimer) window.clearTimeout(idleTimer);
			};
		})().catch((err) => {
			// eslint-disable-next-line no-console
			console.error("[Globe] failed to initialize", err);
		});

		return () => {
			disposed = true;
			cleanup?.();
		};
	}, [size]);

	return (
		<div
			className="hide-narrow"
			style={{
				position: "absolute",
				top: "calc(50% - 56px)",
				right: "max(40px, calc((100vw - 1200px) / 2))",
				width: size,
				height: size,
				transform: "translateY(-50%)",
				opacity: ready ? 1 : 0,
				transition: "opacity 600ms var(--ease-out-quart)",
				zIndex: 2,
				pointerEvents: "auto",
			}}
		>
			<div
				ref={containerRef}
				style={{
					width: "100%",
					height: "100%",
					position: "relative",
					touchAction: "none",
				}}
			/>
		</div>
	);
}
