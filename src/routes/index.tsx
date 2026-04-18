import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Work } from "@/components/Work";

export const Route = createFileRoute("/")({
	component: HomePage,
});

function scrollToId(id: string) {
	const el = document.getElementById(id);
	if (!el) return;
	const y = el.getBoundingClientRect().top + window.pageYOffset - 64;
	window.scrollTo({ top: y, behavior: "smooth" });
}

function HomePage() {
	const hash = useRouterState({ select: (s) => s.location.hash });

	useEffect(() => {
		if (hash) scrollToId(hash);
	}, [hash]);

	return (
		<>
			<Nav activeHash={hash || undefined} />
			<main>
				<Hero
					onCta={() => scrollToId("contact")}
					onSecondary={() => scrollToId("products")}
				/>
				<Services />
				<Work />
				<Process />
				<About />
				<Testimonials />
				<Contact />
			</main>
			<Footer />
		</>
	);
}
