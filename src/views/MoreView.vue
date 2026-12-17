<template>
	<div class="lower-about">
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
					>my ultramarathon results</a
				>
			</li>
			<li>
				<a
					href="https://open.spotify.com/artist/4cncWMR1Es6HRLdr2rSW9e"
					target="_blank"
					rel="noopener noreferrer"
					>my band slow fix on spotify</a
				>
			</li>
		</ul>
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

.lower-about p {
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
}
.links-list a:hover {
	background-color: var(--text-color);
}
.links-list a:focus-visible {
	outline-color: var(--primary-color);
}
.links-list a[href^="http"] {
	padding-right: 2.5rem;
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>');
	background-repeat: no-repeat;
	background-position: right 0.85rem center;
}
</style>
