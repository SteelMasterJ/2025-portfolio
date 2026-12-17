<template>
	<PageHero title="Contact" subtitle="A few links and ways to get in touch" />

	<div class="contact-grid">
		<a
			v-for="contact in contacts"
			:key="contact.id"
			:href="contact.link"
			:target="contact.external ? '_blank' : undefined"
			:rel="contact.external ? 'noopener noreferrer' : undefined"
			class="contact-card"
		>
			<div class="contact-info">
				<h2>{{ contact.title }}</h2>
				<p>{{ contact.subtitle }}</p>
			</div>
		</a>
	</div>
</template>

<script setup>
import { ref } from "vue";
import PageHero from "../components/PageHero.vue";

const contacts = ref([
	{
		id: 0,
		title: "Resume",
		subtitle: "View my resume",
		link: "https://docs.google.com/document/d/1WwGzPfILkZxpMS_i6ASmZxlvf38ktxyn0_KKynkxZfU/edit?usp=sharing",
		external: true,
	},
	{
		id: 1,
		title: "Email",
		subtitle: "Reach out via email",
		link: "mailto:joseph.steel.iv@gmail.com",
		external: false,
	},
	{
		id: 2,
		title: "LinkedIn",
		subtitle: "Connect with me professionally",
		link: "https://www.linkedin.com/in/joseph-steel-6271a955/",
		external: true,
	},
	{
		id: 3,
		title: "GitHub",
		subtitle: "Check out my repositories",
		link: "https://github.com/SteelMasterJ",
		external: true,
	},
	{
		id: 4,
		title: "Spotify",
		subtitle: "My band slow fix on Spotify",
		link: "https://open.spotify.com/artist/4cncWMR1Es6HRLdr2rSW9e",
		external: true,
	},
]);
</script>

<style scoped>
.contact-grid {
	display: flex;
	flex-direction: column;
	gap: 1.5rem;
	margin-top: 2rem;
	padding-bottom: 4rem;
}

.contact-card {
	background-color: var(--text-lighter);
	color: var(--background-color);
	padding: 1.5rem 5rem 1.5rem 2rem;
	border-radius: 0.75rem;
	text-decoration: none;
	display: flex;
	flex-direction: column;
	width: 100%;
	transition:
		background-color 0.2s ease,
		transform 0.2s ease;
	background-repeat: no-repeat;
	background-position: right 2rem center;
	box-sizing: border-box;
}

.contact-card[target="_blank"] {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>');
}

.contact-card[href^="mailto:"] {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>');
}

@media (max-width: 480px) {
	.contact-card {
		padding: 1.25rem 3.25rem 1.25rem 1.25rem;
		background-position: right 1rem center;
	}
}

.contact-card:hover {
	background-color: var(--text-color);
	transform: translateY(-3px);
}

@media (prefers-reduced-motion: reduce) {
	.contact-card:hover {
		transform: none;
	}
}

.contact-info {
	display: flex;
	flex-direction: column;
}

.contact-info h2 {
	margin: 0 0 0.5rem 0;
	font-size: 1.5rem;
}

.contact-info p {
	margin: 0;
	font-size: 1.1rem;
	opacity: 0.85;
}
</style>
