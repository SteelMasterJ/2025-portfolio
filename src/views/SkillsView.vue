<template>
	<div class="lower-about">
		<div class="skills-container">
			<h3>My Technical and Creative Skills</h3>

			<section class="skill-category frontend-development">
				<h4>Front-End Development</h4>
				<ul class="skills-list">
					<li>JavaScript</li>
					<li>CSS</li>
					<li>HTML</li>
					<li>TypeScript</li>
					<li>Vue.js</li>
					<li>React</li>
					<li>jQuery</li>
					<li>Bootstrap</li>
				</ul>
			</section>

			<section class="skill-category backend-fullstack">
				<h4>Back-End &amp; Full-Stack</h4>
				<ul class="skills-list">
					<li>Node.js</li>
					<li>Next.js</li>
					<li>Gatsby</li>
					<li>APIs/GraphQL</li>
				</ul>
			</section>

			<section class="skill-category tools-and-versioning">
				<h4>Tools &amp; Version Control</h4>
				<ul class="skills-list">
					<li>Git</li>
				</ul>
			</section>

			<section class="skill-category design-and-creative">
				<h4>Design &amp; Creative</h4>
				<ul class="skills-list">
					<li>Adobe CC</li>
				</ul>
			</section>
		</div>
	</div>
</template>

<script setup></script>

<style scoped>
.lower-about {
	background-color: var(--background-color);
	background-image: url("../assets/nightsky.jpg");
	background-size: cover;
	background-position: center;
	min-height: 25vh;
	display: flex;
	justify-content: center;
	flex-direction: column;
	color: var(--text-color);
	font-size: clamp(1rem, 2.5vw, 1.35rem);
	padding: clamp(1.25rem, 4vw, 3rem);
	border-radius: 0 0 1rem 1rem;
}

.skills-container h3 {
	margin-top: 0;
	font-size: clamp(1.25rem, 3.5vw, 1.75rem);
}

.skill-category h4 {
	font-size: clamp(1.1rem, 3vw, 1.4rem);
	margin-bottom: 0.5rem;
}

.skills-list {
	margin-top: 0;
}
</style>
