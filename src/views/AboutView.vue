<template>
	<div class="about-page-top">
		<h1>joey steel</h1>
		<h2>front end web developer</h2>
	</div>
	<NavSlider v-model="activeComponentID" :nav-items="navItems" aria-label="About sections" />
	<div
		:id="`panel-${activeComponentID}`"
		role="tabpanel"
		:aria-labelledby="`tab-${activeComponentID}`"
		tabindex="0"
		class="about-tabpanel"
	>
		<component :is="activeComponent" />
	</div>
</template>

<script setup>
import { computed, ref } from "vue";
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

const activeComponent = computed(() => componentMap[activeComponentID.value]);
</script>

<style scoped>
.about-page-top {
	background-image: url("../assets/profile-pic-2026.jpg");
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	background-blend-mode: multiply;
	background-color: rgba(0, 0, 0, 0.4);
	min-height: 75vh;
	display: flex;
	justify-content: center;
	flex-direction: column;
	border-radius: 1rem 1rem 0 0;
	padding: clamp(1rem, 3vw, 1.5rem);
	margin-top: 2rem;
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
	border-radius: 0 0 1rem 1rem;
}
</style>
