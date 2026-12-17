<template>
	<div class="more-content">
		<p>
			Beyond being a proud father, I'm a Ranger/Bard hybrid at heart. I spend much of my time as a
			trail runner, ultramarathoner, and backcountry explorer. When I'm not on the trails, I’m
			usually behind a drum kit, picking up a guitar, or diving into video games and immersive
			fantasy lore like Harry Potter or Lord of the Rings.
		</p>
		<ul class="links-list">
			<li>
				<a
					href="https://ultrasignup.com/results_participant.aspx?fname=Joseph&lname=Steel"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>my ultramarathon results<span class="sr-only"> (opens in a new tab)</span></span>
					<ExternalLinkIcon :size="18" />
				</a>
			</li>
			<li>
				<a
					href="https://open.spotify.com/artist/4cncWMR1Es6HRLdr2rSW9e"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>my band slow fix on spotify<span class="sr-only"> (opens in a new tab)</span></span>
					<ExternalLinkIcon :size="18" />
				</a>
			</li>
		</ul>
	</div>
</template>

<script setup>
import ExternalLinkIcon from "../components/ExternalLinkIcon.vue";
</script>

<style scoped>
.more-content p {
	margin-top: 0;
}

.links-list {
	list-style-type: none;
	padding: 0;
	margin: 2rem 0 0 0;
}
.links-list li {
	margin-bottom: 1.5rem;
	display: flex;
	justify-content: center;
}
.links-list li:last-child {
	margin-bottom: 0;
}
.links-list a {
	background-color: var(--text-lighter);
	color: var(--background-color);
	padding: 0.65rem 1.25rem;
	min-height: 44px;
	max-width: 100%;
	border-radius: 5px;
	text-decoration: none;
	text-align: center;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 0.5rem;
}
.links-list a:hover {
	background-color: var(--text-color);
}
.links-list a:focus-visible {
	outline-color: var(--primary-color);
}
</style>
