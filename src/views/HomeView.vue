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
	</header>
	<section class="lower-home">
		<p>
			I am a web developer, designer, and artist who is passionate about creative solutions that
			empower all.
		</p>
	</section>
</template>

<style scoped>
.home-page-top {
	background-color: var(--background-color);
	background-image: url("../assets/profile-photo.jpg");
	background-size: cover;
	background-position: center 25%;
	background-repeat: no-repeat;
	min-height: 75vh;
	display: flex;
	justify-content: flex-end;
	align-items: flex-start;
	flex-direction: column;
	border-radius: 1rem 1rem 0 0;
	padding: clamp(1rem, 3vw, 1.5rem);
	margin-top: 2rem;
}

.home-hero-content {
	background-color: rgba(0, 0, 0, 0.68);
	-webkit-backdrop-filter: blur(4px);
	backdrop-filter: blur(4px);
	border: 1px solid transparent;
	border-radius: 0.75rem;
	padding: clamp(0.75rem, 2.5vw, 1.25rem) clamp(0.75rem, 3vw, 1.5rem);
	max-width: 100%;
	min-width: 0;
	overflow-wrap: break-word;
}

@media (prefers-reduced-transparency: reduce) {
	.home-hero-content {
		background-color: var(--background-color);
		-webkit-backdrop-filter: none;
		backdrop-filter: none;
	}
}

.home-page-top h1 {
	font-size: clamp(2.25rem, 8vw, 5rem);
	line-height: 1.1;
	margin: 0 0 0.75rem 0;
	color: var(--text-color);
}

.home-page-top h1 a {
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
