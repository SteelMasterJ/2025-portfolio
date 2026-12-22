<script setup>
import { RouterView } from "vue-router";
import TheNavbar from "./components/TheNavbar.vue";
import TheFooter from "./components/TheFooter.vue";
</script>

<template>
	<div class="app-shell">
		<a href="#main-content" class="skip-link">Skip to main content</a>
		<TheNavbar />
		<main id="main-content" tabindex="-1">
			<RouterView />
		</main>
		<TheFooter />
	</div>
</template>

<style>
:root {
	--primary-color: #71d7ff;
	--primary-color-on-light: #005b82;
	--text-color: #fff;
	--text-lighter: #e7e7e7;
	--background-color: #333;
	--surface-dark-elevated: #1f1f1f;
	--surface-dark-hover: #3b3b3b;
	--border-dark: #8a8a8a;
	--surface-light: #f4f4f4;
}

.sr-only {
	position: absolute;
	width: 1px;
	height: 1px;
	padding: 0;
	margin: -1px;
	overflow: hidden;
	clip: rect(0, 0, 0, 0);
	white-space: nowrap;
	border: 0;
}

.skip-link {
	position: absolute;
	top: -100%;
	left: 0.75rem;
	z-index: 1100;
	background-color: var(--background-color);
	color: var(--text-color);
	padding: 0.75rem 1.25rem;
	border-radius: 0.5rem;
	text-decoration: none;
	font-weight: 600;
	border: 2px solid var(--primary-color);
}

.skip-link:focus {
	top: 0.75rem;
}

.skip-link:focus-visible {
	outline-color: var(--primary-color);
}

a.hover-white-blue-gradient {
	text-decoration: none;
	color: var(--text-color);
	background-image: linear-gradient(to right, var(--text-color), var(--primary-color));
	background-size: 300% 100%;
	background-position: 0 0;
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;
	background-clip: text;
	transition: background-position 0.3s ease;
}
a.hover-white-blue-gradient:hover,
a.hover-white-blue-gradient:focus-visible {
	background-position: 100% 0;
}

.hover-black-blue-gradient {
	text-decoration: none;
	color: var(--background-color);
	background-image: linear-gradient(
		to right,
		var(--background-color),
		var(--primary-color-on-light)
	);
	background-size: 300% 100%;
	background-position: 0 0;
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;
	background-clip: text;
	transition: background-position 0.3s ease;
}
.hover-black-blue-gradient:hover,
.hover-black-blue-gradient:focus-visible {
	background-position: 100% 0;
	cursor: pointer;
}

a:focus-visible,
button:focus-visible,
[tabindex]:focus-visible {
	outline: 2px solid var(--primary-color-on-light);
	outline-offset: 2px;
}

a.hover-white-blue-gradient:focus-visible {
	outline-color: var(--primary-color);
}

@media (forced-colors: active) {
	a.hover-white-blue-gradient,
	.hover-black-blue-gradient {
		background-image: none;
		-webkit-text-fill-color: LinkText;
		color: LinkText;
	}

	a:focus-visible,
	button:focus-visible,
	[tabindex]:focus-visible {
		outline: 2px solid Highlight;
	}
}

@media (prefers-reduced-motion: reduce) {
	*,
	*::before,
	*::after {
		animation-duration: 0.01ms !important;
		transition-duration: 0.01ms !important;
		scroll-behavior: auto !important;
	}
}

*,
*::before,
*::after {
	box-sizing: border-box;
}

body {
	font-family:
		-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif,
		"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
	line-height: 1.6;
	margin: 0;
	background-color: var(--surface-light);
	color: var(--background-color);
}

.app-shell {
	display: flex;
	flex-direction: column;
	min-height: 100vh;
}

main {
	flex: 1;
	width: 100%;
	max-width: 900px;
	margin: 0 auto;
	padding: clamp(0.75rem, 3vw, 1.25rem);
}
</style>
