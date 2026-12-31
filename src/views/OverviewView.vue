<template>
	<div class="overview-content">
		<p>
			I'm a front end software engineer based in Charlottesville, VA (open to remote and hybrid
			work), with {{ yearsSince2020 }}+ years building production web apps.
		</p>
		<p>
			Day to day, I work across Vue (2 and 3), TypeScript, Lit Web Components, and Node.js—focusing
			on frontend architecture, design systems, WCAG / Section 508 accessibility, and automated
			testing. Lately, I've also been building local-LLM workflows, RAG tools, and reusable AI agent
			plugin libraries.
		</p>
		<p>
			AI coding tools are great, but they still work best when someone on the keyboard knows HTML,
			CSS, JavaScript, and accessibility from the ground up. I like shipping clean, lightweight
			code—and publishing small, zero-dependency packages on npm when a pattern is worth reusing.
		</p>
	</div>
</template>

<script setup>
const pastDate = new Date("2020-04-01");
const diffInMs = Date.now() - pastDate.getTime();
const yearsSince2020 = Math.floor(diffInMs / (1000 * 60 * 60 * 24 * 365.25));
</script>

<style scoped>
.overview-content p:first-child {
	margin-top: 0;
}

.overview-content p:last-child {
	margin-bottom: 0;
}
</style>
