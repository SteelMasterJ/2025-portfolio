<template>
	<PageHero title="Coding Projects" subtitle="Just a few case studies and old projects" />

	<ul class="projects-grid">
		<li v-for="project in projects" :key="project.id">
			<article class="project-card">
				<div class="project-image">
					<img
						:src="project.image"
						alt=""
						:width="project.width"
						:height="project.height"
						loading="lazy"
						decoding="async"
					/>
				</div>
				<div class="project-content">
					<div class="project-details">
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

const projects = ref([
	{
		id: 0,
		title: "This Portfolio Site",
		description:
			"The very site you are looking at! A super lightweight, fast, and modern portfolio site built with a focus on clean design, smooth animations, and a modern aesthetic.",
		tech: ["Vue 3", "Vite", "Vue Router", "CSS3", "HTML5"],
		link: "https://github.com/SteelMasterJ/2025-portfolio",
		image: getImageUrl("portfolio.jpg"),
		width: 800,
		height: 828,
	},
	{
		id: 1,
		title: "Old Portfolio",
		description:
			"A look back at my previous portfolio site. It shows how far I've come in my development journey.",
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
		link: "https://github.com/SteelMasterJ/joeysteel2020portfolio",
		image: getImageUrl("old-portfolio.jpg"),
		width: 900,
		height: 658,
	},
	{
		id: 2,
		title: "Poke Dragger",
		description:
			"A fun interactive application involving Pokemon data and drag-and-drop functionality.",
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
	{
		id: 3,
		title: "Shopping Cart App",
		description:
			"A fully functional shopping cart experience with state management and product listings.",
		tech: ["React", "Redux", "React Router", "Tailwind", "Node.js", "Axios", "Jest", "CSS", "HTML"],
		link: "https://naughty-lalande-d280d5.netlify.app/",
		image: getImageUrl("shoppingcartapp.png"),
		width: 1148,
		height: 624,
	},
	{
		id: 4,
		title: "Stock Number",
		description: "An application designed for tracking stock levels or numbers efficiently.",
		tech: ["React", "Bootstrap", "Node.js", "Axios", "Jest", "CSS", "HTML"],
		link: "https://agitated-einstein-65437c.netlify.app/",
		image: getImageUrl("stocknumber.png"),
		width: 1150,
		height: 749,
	},
]);
</script>

<style scoped>
.projects-grid {
	list-style: none;
	padding: 0 0 4rem 0;
	margin: 2rem 0 0 0;
	display: grid;
	grid-template-columns: 1fr;
	gap: 2rem;
}

.project-card {
	position: relative;
	background-color: var(--background-color);
	border-radius: 0.75rem;
	color: var(--text-color);
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
	transition:
		transform 0.2s ease,
		box-shadow 0.2s ease,
		background-color 0.2s ease;
	display: flex;
	flex-direction: column;
	overflow: hidden;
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

.project-content h2 {
	margin: 0 0 1rem 0;
	font-size: 1.5rem;
	color: var(--text-color);
}

.project-content p {
	margin: 0 0 1.5rem 0;
	line-height: 1.5;
	color: var(--text-lighter);
	flex-grow: 1;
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
}
</style>
