<template>
	<div class="skills-container">
		<h3>My Technical and Creative Skills</h3>

		<section class="skill-category">
			<h4>Languages</h4>
			<ul class="skills-list" role="list">
				<li>JavaScript (ES6+)</li>
				<li>TypeScript</li>
				<li>HTML5</li>
				<li>CSS3</li>
				<li>SASS/SCSS</li>
				<li>Less</li>
				<li>SQL</li>
				<li>C#</li>
				<li>Python</li>
			</ul>
		</section>

		<section class="skill-category">
			<h4>Frameworks &amp; Libraries</h4>
			<ul class="skills-list" role="list">
				<li>Vue (2 &amp; 3)</li>
				<li>React</li>
				<li>Angular</li>
				<li>Lit (Web Components)</li>
				<li>Next.js</li>
				<li>Gatsby</li>
				<li>Node.js</li>
				<li>Express</li>
			</ul>
		</section>

		<section class="skill-category">
			<h4>UI, Design &amp; Accessibility</h4>
			<ul class="skills-list" role="list">
				<li>Tailwind CSS</li>
				<li>Vuetify</li>
				<li>Zero-Dependency UI Libraries</li>
				<li>Design Systems</li>
				<li>Storybook</li>
				<li>WCAG / Section 508</li>
				<li>Vector SVG</li>
				<li>Adobe CC</li>
			</ul>
		</section>

		<section class="skill-category">
			<h4>Testing &amp; Tools</h4>
			<ul class="skills-list" role="list">
				<li>Jest</li>
				<li>Vitest</li>
				<li>Cypress</li>
				<li>Playwright</li>
				<li>axe DevTools</li>
				<li>Vite</li>
				<li>Webpack</li>
				<li>npm</li>
				<li>Git</li>
				<li>CI/CD</li>
				<li>Netlify</li>
			</ul>
		</section>

		<section class="skill-category">
			<h4>AI &amp; Agentic Workflows</h4>
			<ul class="skills-list" role="list">
				<li>Local LLMs (LM Studio)</li>
				<li>RAG Architecture</li>
				<li>AI Plugin Libraries (Skills, Agents, Hooks)</li>
				<li>Automated Error-Triage Pipelines</li>
				<li>GitHub Copilot CLI</li>
				<li>Pi Agent Harness</li>
			</ul>
		</section>
	</div>
</template>

<style scoped>
.skills-container h3 {
	margin-top: 0;
	font-size: clamp(1.25rem, 3.5vw, 1.75rem);
}

.skill-category {
	margin-bottom: 1.5rem;
}

.skill-category:last-child {
	margin-bottom: 0;
}

.skill-category h4 {
	font-size: clamp(1.05rem, 2.75vw, 1.3rem);
	margin: 0 0 0.65rem 0;
}

.skills-list {
	list-style: none;
	padding: 0;
	margin: 0;
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
}

.skills-list li {
	background-color: var(--surface-dark-elevated);
	border: 1px solid var(--border-dark);
	border-radius: 0.35rem;
	padding: 0.3rem 0.65rem;
	font-size: clamp(0.875rem, 2vw, 1rem);
	color: var(--text-lighter);
	line-height: 1.35;
	max-width: 100%;
	overflow-wrap: anywhere;
}
</style>
