import { createFileRoute, notFound } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ProjectDetail } from "@/components/ProjectDetail";
import { findProject } from "@/data/projects";

export const Route = createFileRoute("/project/$slug")({
	loader: ({ params }) => {
		const project = findProject(params.slug);
		if (!project) throw notFound();
		return { project };
	},
	head: ({ loaderData }) => ({
		meta: loaderData
			? [
					{ title: `${loaderData.project.title} — Kove & Co` },
					{ name: "description", content: loaderData.project.brief },
				]
			: [],
	}),
	component: ProjectRoute,
	notFoundComponent: NotFound,
});

function ProjectRoute() {
	const { project } = Route.useLoaderData();
	return (
		<>
			<Nav />
			<main>
				<ProjectDetail project={project} />
			</main>
			<Footer />
		</>
	);
}

function NotFound() {
	return (
		<>
			<Nav />
			<main style={{ padding: "128px 0" }}>
				<div className="container" style={{ textAlign: "center" }}>
					<div className="eyebrow" style={{ marginBottom: 20 }}>
						404 · CASE NOT FOUND
					</div>
					<h1
						style={{ fontSize: 44, fontWeight: 500, letterSpacing: "-0.025em" }}
					>
						This case has moved, or never existed.
					</h1>
				</div>
			</main>
			<Footer />
		</>
	);
}
