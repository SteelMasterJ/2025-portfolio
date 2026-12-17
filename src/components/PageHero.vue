<template>
	<header class="page-hero">
		<div class="page-hero-header">
			<h1>{{ title }}</h1>
			<p v-if="subtitle" class="page-subtitle">{{ subtitle }}</p>
		</div>
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="100"
			height="100"
			viewBox="0 0 64 64"
			fill="none"
			aria-hidden="true"
			focusable="false"
		>
			<defs>
				<linearGradient :id="gradientId" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#007CF0" />
					<stop offset="100%" stop-color="#00DFD8" />
				</linearGradient>
			</defs>

			<rect width="64" height="64" rx="32" :fill="`url(#${gradientId})`" />

			<g stroke="white" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
				<path d="M26 22L16 32L26 42" />
				<path d="M38 22L48 32L38 42" />
				<path d="M38 16L26 48" />
			</g>
		</svg>
	</header>
</template>

<script setup>
import { useId } from "vue";

defineProps({
	title: {
		type: String,
		required: true,
	},
	subtitle: {
		type: String,
		default: "",
	},
});

const gradientId = useId();
</script>

<style scoped>
.page-hero {
	background-color: var(--background-color);
	background-image:
		/* White Stars */
		radial-gradient(1px 1px at 25px 35px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1.5px 1.5px at 100px 60px, white, rgba(255, 255, 255, 0)),
		radial-gradient(2px 2px at 150px 120px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 200px 150px, white, rgba(255, 255, 255, 0)),
		radial-gradient(3px 3px at 250px 80px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1.5px 1.5px at 300px 50px, white, rgba(255, 255, 255, 0)),
		radial-gradient(2.5px 2.5px at 350px 180px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 400px 250px, white, rgba(255, 255, 255, 0)),
		radial-gradient(4px 4px at 450px 40px, white, rgba(255, 255, 255, 0)),
		radial-gradient(2px 2px at 500px 100px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 550px 220px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1.5px 1.5px at 600px 300px, white, rgba(255, 255, 255, 0)),
		radial-gradient(3px 3px at 650px 150px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 700px 80px, white, rgba(255, 255, 255, 0)),
		radial-gradient(2px 2px at 750px 250px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 800px 200px, white, rgba(255, 255, 255, 0)),
		radial-gradient(3.5px 3.5px at 850px 60px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1.5px 1.5px at 900px 150px, white, rgba(255, 255, 255, 0)),
		radial-gradient(2px 2px at 950px 280px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 50px 400px, white, rgba(255, 255, 255, 0)),
		radial-gradient(2.5px 2.5px at 200px 500px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1.5px 1.5px at 400px 600px, white, rgba(255, 255, 255, 0)),
		radial-gradient(3px 3px at 600px 450px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 800px 550px, white, rgba(255, 255, 255, 0)),
		radial-gradient(2px 2px at 900px 400px, white, rgba(255, 255, 255, 0)),
		/* Orange Stars */
		radial-gradient(2px 2px at 75px 200px, rgba(255, 200, 100, 1), rgba(255, 200, 100, 0)),
		radial-gradient(3px 3px at 220px 330px, rgba(255, 200, 100, 0.8), rgba(255, 200, 100, 0)),
		radial-gradient(1.5px 1.5px at 480px 520px, rgba(255, 200, 100, 0.9), rgba(255, 200, 100, 0)),
		radial-gradient(2.5px 2.5px at 700px 400px, rgba(255, 200, 100, 1), rgba(255, 200, 100, 0)),
		radial-gradient(4px 4px at 880px 220px, rgba(255, 200, 100, 0.7), rgba(255, 200, 100, 0)),
		radial-gradient(2px 2px at 150px 750px, rgba(255, 200, 100, 1), rgba(255, 200, 100, 0)),
		radial-gradient(3px 3px at 550px 850px, rgba(255, 200, 100, 0.8), rgba(255, 200, 100, 0)),
		radial-gradient(1.5px 1.5px at 820px 920px, rgba(255, 200, 100, 0.9), rgba(255, 200, 100, 0)),
		/* Blue Stars */
		radial-gradient(2px 2px at 120px 450px, rgba(130, 210, 255, 1), rgba(130, 210, 255, 0)),
		radial-gradient(3px 3px at 380px 80px, rgba(130, 210, 255, 0.8), rgba(130, 210, 255, 0)),
		radial-gradient(1.5px 1.5px at 520px 280px, rgba(130, 210, 255, 0.9), rgba(130, 210, 255, 0)),
		radial-gradient(2.5px 2.5px at 650px 650px, rgba(130, 210, 255, 1), rgba(130, 210, 255, 0)),
		radial-gradient(4px 4px at 920px 500px, rgba(130, 210, 255, 0.7), rgba(130, 210, 255, 0)),
		radial-gradient(2px 2px at 280px 900px, rgba(130, 210, 255, 1), rgba(130, 210, 255, 0)),
		radial-gradient(3px 3px at 450px 700px, rgba(130, 210, 255, 0.8), rgba(130, 210, 255, 0)),
		radial-gradient(1.5px 1.5px at 720px 120px, rgba(130, 210, 255, 0.9), rgba(130, 210, 255, 0)),
		/* Additional White Stars for Density */
		radial-gradient(1px 1px at 180px 40px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 320px 280px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1.5px 1.5px at 580px 40px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 740px 320px, white, rgba(255, 255, 255, 0)),
		radial-gradient(2px 2px at 960px 80px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 40px 650px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1.5px 1.5px at 260px 420px, white, rgba(255, 255, 255, 0)),
		radial-gradient(1px 1px at 500px 750px, white, rgba(255, 255, 255, 0)),
		radial-gradient(2px 2px at 780px 850px, white, rgba(255, 255, 255, 0));
	background-repeat: repeat;
	background-size: 1000px 1000px;
	min-height: 35vh;
	display: flex;
	align-items: center;
	border-radius: 1rem;
	padding: clamp(2rem, 6vw, 4rem) clamp(1.25rem, 4vw, 2rem);
	margin-top: 2rem;
	position: relative;
	overflow: hidden;
	z-index: 1;
}

.page-hero-header {
	text-align: left;
	color: var(--text-color);
	z-index: 2;
}

.page-hero-header h1 {
	margin: 0 0 0.5rem 0;
	font-size: clamp(2.25rem, 8vw, 5rem);
	line-height: 1.1;
}

.page-subtitle {
	margin: 0;
	font-weight: 400;
	font-size: clamp(1.15rem, 4vw, 2.5rem);
	line-height: 1.3;
	color: var(--text-lighter);
}

.page-hero svg {
	position: absolute;
	right: -20px;
	bottom: -20px;
	width: 400px;
	height: 400px;
	opacity: 0.15;
	z-index: 0;
	transform: rotate(-15deg);
	pointer-events: none;
	transition: transform 0.5s ease;
}
</style>
