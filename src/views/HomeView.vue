<template>
	<header class="home-page-top">
		<div class="home-hero-content">
			<h1>
				hello. i'm <router-link to="/about" class="hover-white-blue-gradient">joey</router-link>
			</h1>
			<ul class="nav-links">
				<li><router-link to="/about" class="hover-white-blue-gradient">developer.</router-link></li>
				<li>
					<router-link to="/projects" class="hover-white-blue-gradient">designer.</router-link>
				</li>
				<li>
					<router-link to="/contact" class="hover-white-blue-gradient">artist.</router-link>
				</li>
			</ul>
		</div>
		<div class="home-hero-media">
			<img
				src="../assets/profile-photo.jpeg"
				alt="Portrait of Joey Steel"
				width="896"
				height="1195"
				fetchpriority="high"
				decoding="async"
				class="home-hero-photo"
			/>
		</div>
	</header>
	<section class="lower-home">
		<p>
			Front end software engineer, UX/UI designer, and artist based in Charlottesville, VA. I build
			accessible web apps, component libraries, and practical AI workflows.
		</p>
	</section>
</template>

<style scoped>
.home-page-top {
	position: relative;
	background-color: var(--background-color);
	border: 1px solid transparent;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	grid-template-rows: auto clamp(3.25rem, 14vw, 5.5rem) auto;
	border-radius: 1rem 1rem 0 0;
	overflow: hidden;
	margin-top: 2rem;
}

.home-hero-media {
	position: relative;
	grid-column: 1;
	grid-row: 1 / 3;
	display: flex;
	justify-content: center;
	align-items: flex-start;
	min-width: 0;
	z-index: 1;
}

.home-hero-media::after {
	content: "";
	position: absolute;
	inset: 0;
	pointer-events: none;
	background: linear-gradient(
		to top,
		var(--background-color) 0%,
		color-mix(in srgb, var(--background-color) 0%, transparent) 22%
	);
}

.home-hero-photo {
	display: block;
	width: auto;
	height: auto;
	max-width: 100%;
	max-height: clamp(260px, 68vh, 520px);
	max-height: clamp(260px, 68svh, 520px);
	aspect-ratio: 896 / 1195;
	object-fit: cover;
	object-position: center 20%;
}

.home-hero-content {
	position: relative;
	z-index: 2;
	grid-column: 1;
	grid-row: 2 / 4;
	justify-self: start;
	align-self: start;
	background-color: rgba(0, 0, 0, 0.72);
	-webkit-backdrop-filter: blur(4px);
	backdrop-filter: blur(4px);
	border: 1px solid transparent;
	border-radius: 0.75rem;
	padding: clamp(0.75rem, 2.5vw, 1.25rem) clamp(0.75rem, 3vw, 1.5rem);
	margin: 0 clamp(0.75rem, 3vw, 1.25rem) clamp(0.75rem, 3vw, 1.25rem);
	max-width: calc(100% - 2 * clamp(0.75rem, 3vw, 1.25rem));
	min-width: 0;
	overflow-wrap: break-word;
	text-align: left;
}

@media (prefers-reduced-transparency: reduce) {
	.home-hero-content {
		background-color: var(--surface-dark-elevated);
		-webkit-backdrop-filter: none;
		backdrop-filter: none;
	}
}

@media (forced-colors: active) {
	.home-hero-media::after {
		display: none;
	}
}

@media (min-width: 640px) {
	.home-page-top {
		grid-template-rows: 1fr;
		min-height: clamp(240px, 60vh, 520px);
		min-height: clamp(240px, 60svh, 520px);
		padding: clamp(1rem, 3vw, 1.5rem);
		align-items: end;
	}

	.home-hero-media {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: auto;
		grid-column: auto;
		grid-row: auto;
		display: block;
		max-width: 100%;
	}

	.home-hero-media::after {
		background: linear-gradient(
			to right,
			var(--background-color) 0%,
			var(--background-color) 2%,
			color-mix(in srgb, var(--background-color) 72%, transparent) 12%,
			color-mix(in srgb, var(--background-color) 0%, transparent) 26%
		);
	}

	.home-hero-photo {
		height: 100%;
		width: auto;
		max-width: 100%;
		max-height: none;
	}

	.home-hero-content {
		grid-column: 1;
		grid-row: 1;
		align-self: end;
		justify-self: start;
		margin: 0;
		max-width: 100%;
	}
}

.home-page-top h1 {
	font-size: clamp(2rem, 6.5vw, 4.75rem);
	line-height: 1.25;
	margin: 0 0 0.75rem 0;
	color: var(--text-color);
}

.home-page-top h1 a {
	display: inline-block;
	padding: 0 0.05em 0.15em;
	margin: 0 -0.05em -0.15em;
	text-decoration: underline;
	text-decoration-color: var(--primary-color);
	text-decoration-thickness: 0.08em;
	text-underline-offset: 0.12em;
}

.home-page-top .nav-links {
	list-style: none;
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem 1.25rem;
	margin: 0;
	padding: 0;
}

.home-page-top .nav-links li {
	font-size: clamp(1.25rem, 5vw, 2rem);
	margin-left: 0;
}

@media (pointer: coarse) {
	.home-page-top h1 a,
	.home-page-top .nav-links a {
		min-height: 44px;
		display: inline-flex;
		align-items: center;
	}
}

.lower-home {
	background-color: var(--background-color);
	background-image: url("../assets/nightsky.jpg");
	background-size: cover;
	background-position: center;
	min-height: 25vh;
	display: flex;
	justify-content: center;
	flex-direction: column;
	color: var(--text-color);
	font-size: clamp(1.1rem, 3vw, 1.75rem);
	padding: clamp(1.25rem, 4vw, 2rem);
	border-radius: 0 0 1rem 1rem;
}

.lower-home p {
	margin: 0;
}
</style>
