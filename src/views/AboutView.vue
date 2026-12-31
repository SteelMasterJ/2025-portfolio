<template>
	<header class="about-page-top">
		<h1>joey steel</h1>
		<h2>front end software engineer &amp; designer</h2>
	</header>
	<NavSlider
		v-model="activeComponentID"
		:nav-items="navItems"
		aria-label="About sections"
		id-prefix="about"
		class="about-nav-slider"
	/>
	<div
		v-for="item in navItems"
		:key="item.id"
		:id="`about-panel-${item.id}`"
		v-show="activeComponentID === item.id"
		role="tabpanel"
		:aria-labelledby="`about-tab-${item.id}`"
		tabindex="0"
		class="about-tabpanel"
	>
		<component :is="componentMap[item.id]" />
	</div>
</template>

<script setup>
import { ref } from "vue";
import NavSlider from "../components/NavSlider.vue";
import OverviewView from "@/views/OverviewView.vue";
import SkillsView from "./SkillsView.vue";
import MoreView from "./MoreView.vue";

const navItems = ref([
	{ id: "overview", name: "overview" },
	{ id: "skills", name: "skills" },
	{ id: "more", name: "a little more" },
]);

const componentMap = {
	overview: OverviewView,
	skills: SkillsView,
	more: MoreView,
};

const activeComponentID = ref("overview");
</script>

<style scoped>
.about-page-top {
	background-color: var(--background-color);
	background-image:
		linear-gradient(rgba(0, 0, 0, 0.68), rgba(0, 0, 0, 0.75)), url("../assets/profile-pic-2026.jpg");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	min-height: 75vh;
	display: flex;
	justify-content: center;
	flex-direction: column;
	border-radius: 1rem 1rem 0 0;
	padding: clamp(1rem, 3vw, 1.5rem);
	margin-top: 2rem;
}
@media (min-width: 501px) {
	.about-page-top {
		padding-bottom: 5.5rem;
	}
	.about-nav-slider {
		margin-top: -4.75em;
	}
}
.about-page-top h1 {
	font-size: clamp(2.25rem, 8vw, 5rem);
	line-height: 1.1;
	margin: 0 0 0.5rem 0;
	color: var(--text-color);
}
.about-page-top h2 {
	font-size: clamp(1.25rem, 5vw, 3rem);
	line-height: 1.2;
	margin: 0;
	color: var(--text-color);
}
.about-tabpanel {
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
</style>
