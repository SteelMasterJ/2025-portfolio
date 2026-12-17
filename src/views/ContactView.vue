<template>
	<PageHero title="Contact" subtitle="A few links and ways to get in touch" />

	<ul class="contact-grid">
		<li v-for="contact in contacts" :key="contact.id">
			<a
				:href="contact.link"
				:target="contact.external ? '_blank' : undefined"
				:rel="contact.external ? 'noopener noreferrer' : undefined"
				class="contact-card"
			>
				<div class="contact-info">
					<h2>
						{{ contact.title
						}}<span v-if="contact.external" class="sr-only"> (opens in a new tab)</span>
					</h2>
					<p>{{ contact.subtitle }}</p>
				</div>
				<ExternalLinkIcon v-if="contact.external" :size="24" class="contact-icon" />
				<svg
					v-else
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
					focusable="false"
					class="contact-icon"
				>
					<rect width="20" height="16" x="2" y="4" rx="2" />
					<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
				</svg>
			</a>
		</li>
	</ul>
</template>

<script setup>
import { ref } from "vue";
import ExternalLinkIcon from "../components/ExternalLinkIcon.vue";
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
	list-style: none;
	padding: 0 0 4rem 0;
	margin: 2rem 0 0 0;
	display: flex;
	flex-direction: column;
	gap: 1.5rem;
}

.contact-card {
	background-color: var(--text-lighter);
	color: var(--background-color);
	padding: 1.5rem 2rem;
	border-radius: 0.75rem;
	text-decoration: none;
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	gap: 1rem;
	width: 100%;
	transition:
		background-color 0.2s ease,
		transform 0.2s ease;
	box-sizing: border-box;
}

.contact-icon {
	flex-shrink: 0;
}

@media (max-width: 480px) {
	.contact-card {
		padding: 1.25rem;
	}
}

.contact-card:hover,
.contact-card:focus-visible {
	background-color: var(--text-color);
	transform: translateY(-3px);
}

@media (prefers-reduced-motion: reduce) {
	.contact-card:hover,
	.contact-card:focus-visible {
		transform: none;
	}
}

.contact-info {
	display: flex;
	flex-direction: column;
	min-width: 0;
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
