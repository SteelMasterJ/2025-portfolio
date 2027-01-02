<template>
	<PageHero
		title="Coding Projects"
		subtitle="Featured builds, open-source work, and past projects"
	/>

	<ul class="projects-grid">
		<li v-for="(project, index) in projects" :key="project.id">
			<article class="project-card" :class="{ 'project-card--featured': project.featured }">
				<div class="project-image">
					<img
						:src="project.image"
						alt=""
						:width="project.width"
						:height="project.height"
						:style="getImageStyle(project)"
						:loading="index === 0 ? 'eager' : 'lazy'"
						decoding="async"
					/>
				</div>
				<div class="project-content">
					<div class="project-details">
						<span v-if="project.badge" class="project-badge">{{ project.badge }}</span>
						<h2>
							<a
								:href="project.link"
								target="_blank"
								rel="noopener noreferrer"
								class="project-link"
							>
								{{ project.title }}<span class="sr-only"> (opens in a new tab)</span>
							</a>
						</h2>
						<p>{{ project.description }}</p>
						<ul class="tech-specs" aria-label="Technologies used">
							<li v-for="tech in project.tech" :key="tech">{{ tech }}</li>
						</ul>
					</div>
					<ExternalLinkIcon :size="24" class="project-card-icon" />
				</div>
			</article>
		</li>
	</ul>
</template>

<script setup>
import { ref } from "vue";
import ExternalLinkIcon from "../components/ExternalLinkIcon.vue";
import PageHero from "../components/PageHero.vue";

const getImageUrl = (name) => {
	return new URL(`../assets/${name}`, import.meta.url).href;
};

const getImageStyle = (project) => {
	const style = {};
	if (project.imagePosition) style.objectPosition = project.imagePosition;
	if (project.imageFit) style.objectFit = project.imageFit;
	if (project.imageBg) style.backgroundColor = project.imageBg;
	return Object.keys(style).length > 0 ? style : undefined;
};

const projects = ref([
	{
		id: "save-ohill",
		featured: true,
		badge: "Featured · Latest Build",
		title: "SaveOHill.com",
		description:
			"End-to-end community advocacy site for the Observatory Hill Preservation Society in Charlottesville, VA—custom vector SVG artwork, responsive layout, copywriting, and an interactive 33-trail map built with @steelmasterj/js-components.",
		tech: [
			"Vue 3",
			"Vite",
			"Vue Router",
			"@steelmasterj/js-components",
			"OpenStreetMap / GeoJSON",
			"Vector SVG",
			"Vitest",
			"WCAG 2.1 AA",
		],
		link: "https://saveohill.com/",
		image: getImageUrl("save-ohill.jpg"),
		imagePosition: "top center",
		width: 960,
		height: 842,
	},
	{
		id: "js-components",
		featured: true,
		badge: "Open Source · Vue 3",
		title: "@steelmasterj/js-components",
		description:
			"A zero-dependency, WCAG 2.1 AA accessible Vue 3 component library published on npm. Includes 25 tree-shakeable components styled with pure vanilla CSS custom properties, full keyboard navigation, and responsive layouts down to 320px.",
		tech: ["Vue 3", "npm Package", "Vanilla CSS", "WCAG 2.1 AA", "Vite", "Vitest", "ESM / CJS"],
		link: "https://www.npmjs.com/package/@steelmasterj/js-components",
		image: getImageUrl("js-components.jpg"),
		imagePosition: "top center",
		width: 960,
		height: 594,
	},
	{
		id: "js-components-angular",
		featured: true,
		badge: "Open Source · Angular",
		title: "@steelmasterj/js-components-angular",
		description:
			"A 25-component Angular 21+ counterpart to @steelmasterj/js-components published on npm. Built with standalone OnPush signal components, ControlValueAccessor form support, pure vanilla CSS tokens, and WCAG 2.1 AA accessibility.",
		tech: [
			"Angular 21+",
			"TypeScript",
			"npm Package",
			"Vanilla CSS",
			"WCAG 2.1 AA",
			"Vitest",
			"APF",
		],
		link: "https://www.npmjs.com/package/@steelmasterj/js-components-angular",
		image: getImageUrl("js-components-angular.svg"),
		imagePosition: "top center",
		width: 960,
		height: 594,
	},
	{
		id: "js-components-react",
		featured: true,
		badge: "Open Source · React",
		title: "@steelmasterj/js-components-react",
		description:
			"A 25-component React 18 & 19 counterpart to @steelmasterj/js-components published on npm. Built with strict TypeScript, RSC-ready ESM/CJS outputs, router-agnostic links, pure vanilla CSS tokens, and WCAG 2.1 AA accessibility.",
		tech: [
			"React 18 & 19",
			"TypeScript",
			"npm Package",
			"Vanilla CSS",
			"WCAG 2.1 AA",
			"Vite",
			"Vitest",
		],
		link: "https://www.npmjs.com/package/@steelmasterj/js-components-react",
		image: getImageUrl("js-components-react.svg"),
		imagePosition: "top center",
		width: 960,
		height: 594,
	},
	{
		id: "graham-stock-number-v2",
		title: "Graham Stock Number V2",
		description:
			"Single-page Benjamin Graham Number stock valuation analyzer built with Next.js, React 19, TypeScript, and @steelmasterj/js-components-react. Features live Yahoo Finance lookups, 3-state valuation verdicts, a visual price benchmark bar, localStorage history, and light/dark themes.",
		tech: [
			"Next.js",
			"React 19",
			"TypeScript",
			"@steelmasterj/js-components-react",
			"Vanilla CSS",
			"Yahoo Finance API",
			"Vitest",
			"WCAG 2.1 AA",
		],
		link: "https://graham-stock-number-v2.netlify.app/",
		image: getImageUrl("graham-stock-number-v2.svg"),
		imagePosition: "center",
		imageFit: "contain",
		imageBg: "#0d131a",
		width: 960,
		height: 594,
	},
	{
		id: "this-portfolio",
		title: "This Portfolio Site",
		description:
			"The site you're on right now. Lightweight, accessible Vue 3 portfolio built with vanilla CSS and zero UI framework bloat.",
		tech: ["Vue 3", "Vite", "Vue Router", "CSS3", "HTML5", "Vitest"],
		link: "https://github.com/steelmasterj/2025-portfolio",
		image: getImageUrl("portfolio.jpg"),
		width: 800,
		height: 828,
	},
	{
		id: "old-portfolio",
		title: "Old Portfolio",
		description:
			"My 2020 portfolio built with React and Gatsby—kept around as a before-and-after snapshot.",
		tech: [
			"React",
			"Gatsby",
			"SASS/SCSS",
			"Tailwind",
			"React Helmet",
			"Babel",
			"GraphQL",
			"CSS",
			"HTML",
		],
		link: "https://github.com/steelmasterj/joeysteel2020portfolio",
		image: getImageUrl("old-portfolio.jpg"),
		width: 900,
		height: 658,
	},
	{
		id: "poke-dragger",
		title: "Poke Dragger",
		description:
			"Interactive Pokémon drag-and-drop toy built with Vue and the HTML5 Drag and Drop API.",
		tech: [
			"Vue",
			"Vite",
			"Node.js",
			"HTML5 Drag and Drop API",
			"Bootstrap",
			"CSS Animations",
			"CSS",
			"HTML",
		],
		link: "https://chic-daifuku-5cc84f.netlify.app/",
		image: getImageUrl("pokedragger.png"),
		width: 767,
		height: 625,
	},
]);
</script>

<style scoped>
.projects-grid {
	list-style: none;
	padding: 0 0 4rem 0;
	margin: 2rem 0 0 0;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 2rem;
}

.project-card {
	position: relative;
	background-color: var(--background-color);
	border: 1px solid transparent;
	border-radius: 0.75rem;
	color: var(--text-color);
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
	transition:
		transform 0.2s ease,
		box-shadow 0.2s ease,
		background-color 0.2s ease,
		border-color 0.2s ease;
	display: flex;
	flex-direction: column;
	overflow: hidden;
}

.project-card--featured {
	border-color: var(--primary-color);
	box-shadow:
		0 4px 18px color-mix(in srgb, var(--primary-color) 16%, transparent),
		0 4px 15px rgba(0, 0, 0, 0.4);
}

@media (min-width: 768px) {
	.project-card {
		flex-direction: row;
	}
}

.project-card:hover,
.project-card:focus-within {
	transform: translateY(-5px);
	box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);
	background-color: var(--surface-dark-hover);
}

.project-card--featured:hover,
.project-card--featured:focus-within {
	box-shadow:
		0 8px 24px color-mix(in srgb, var(--primary-color) 24%, transparent),
		0 10px 20px rgba(0, 0, 0, 0.5);
}

.project-link {
	color: inherit;
	text-decoration: none;
}

.project-link::after {
	content: "";
	position: absolute;
	inset: 0;
}

.project-link:focus-visible {
	outline-color: var(--primary-color);
}

@media (prefers-reduced-motion: reduce) {
	.project-card:hover,
	.project-card:focus-within {
		transform: none;
	}
}

.project-image {
	width: 100%;
	height: 250px;
	background-color: transparent;
	border-radius: 0.75rem 0.75rem 0 0;
	overflow: hidden;
}

@media (min-width: 768px) {
	.project-image {
		flex: 0 0 40%;
		width: 40%;
		height: auto;
		min-height: 250px;
		border-radius: 0.75rem 0 0 0.75rem;
	}
}

.project-image img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	border-radius: inherit;
	display: block;
}

.project-content {
	padding: 1.5rem;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 1.25rem;
	flex: 1 1 0;
	min-width: 0;
}

.project-details {
	display: flex;
	flex-direction: column;
	flex: 1 1 0;
	min-width: 0;
}

.project-card-icon {
	color: var(--text-color);
}

@media (max-width: 480px) {
	.project-content {
		padding: 1.25rem;
		gap: 0.75rem;
	}
}

.project-badge {
	align-self: flex-start;
	display: inline-block;
	margin-bottom: 0.65rem;
	padding: 0.2rem 0.65rem;
	border-radius: 9999px;
	background-color: var(--primary-color);
	color: var(--surface-dark-elevated);
	font-size: 0.75rem;
	font-weight: 700;
	letter-spacing: 0.04em;
	text-transform: uppercase;
	line-height: 1.3;
}

.project-content h2 {
	margin: 0 0 1rem 0;
	font-size: 1.5rem;
	color: var(--text-color);
	overflow-wrap: anywhere;
}

@media (forced-colors: active) {
	.project-card,
	.project-badge {
		border: 1px solid CanvasText;
	}

	.project-card--featured {
		border: 2px solid Highlight;
	}
}

.project-content p {
	margin: 0 0 1.5rem 0;
	line-height: 1.5;
	color: var(--text-lighter);
	flex-grow: 1;
	overflow-wrap: anywhere;
}

.tech-specs {
	list-style: none;
	padding: 0;
	margin: 0;
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
}

.tech-specs li {
	background-color: var(--background-color);
	padding: 0.25rem 0.5rem;
	border-radius: 0.25rem;
	font-size: 0.875rem;
	color: var(--primary-color);
	border: 1px solid var(--border-dark);
	font-weight: 500;
	max-width: 100%;
	overflow-wrap: anywhere;
}
</style>
