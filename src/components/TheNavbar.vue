<template>
	<nav class="navbar" aria-label="Primary">
		<div class="container">
			<div class="nav-header">
				<router-link to="/" class="logo" @click="closeMenu">joeysteel.com</router-link>
				<button
					ref="menuToggleRef"
					type="button"
					class="menu-toggle"
					@click="toggleMenu"
					:aria-expanded="String(isMenuOpen)"
					aria-controls="primary-nav-links"
					aria-label="Toggle navigation menu"
				>
					<span class="hamburger" aria-hidden="true"></span>
					<span class="hamburger" aria-hidden="true"></span>
					<span class="hamburger" aria-hidden="true"></span>
				</button>
			</div>
			<ul id="primary-nav-links" class="nav-links" :class="{ 'is-open': isMenuOpen }">
				<li>
					<router-link to="/about" class="hover-white-blue-gradient" @click="closeMenu"
						>about</router-link
					>
				</li>
				<li>
					<router-link to="/projects" class="hover-white-blue-gradient" @click="closeMenu"
						>projects</router-link
					>
				</li>
				<li>
					<router-link to="/contact" class="hover-white-blue-gradient" @click="closeMenu"
						>contact</router-link
					>
				</li>
			</ul>
		</div>
	</nav>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";

const isMenuOpen = ref(false);
const menuToggleRef = ref(null);
const route = useRoute();

const toggleMenu = () => {
	isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
	isMenuOpen.value = false;
};

const handleKeydown = (event) => {
	if (event.key === "Escape" && isMenuOpen.value) {
		closeMenu();
		menuToggleRef.value?.focus();
	}
};

if (route) {
	watch(() => route.fullPath, closeMenu);
}

onMounted(() => {
	if (typeof window !== "undefined") {
		window.addEventListener("keydown", handleKeydown);
	}
});

onUnmounted(() => {
	if (typeof window !== "undefined") {
		window.removeEventListener("keydown", handleKeydown);
	}
});
</script>

<style scoped>
.navbar {
	position: sticky;
	top: 0;
	width: 100%;
	z-index: 1000;
	background-color: var(--background-color);
	padding-top: 1rem;
	padding-bottom: 1rem;
}
.navbar .container {
	display: flex;
	justify-content: space-between;
	align-items: center;
	max-width: 900px;
	margin: 0 auto;
	padding: 0 clamp(0.75rem, 4vw, 1.5rem);
}
.nav-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.navbar .logo {
	color: var(--text-color);
	font-size: clamp(1.35rem, 5vw, 1.75rem);
	text-decoration: none;
}
.navbar .logo:hover {
	color: var(--text-lighter);
}
.navbar a:focus-visible,
.navbar button:focus-visible {
	outline-color: var(--primary-color);
}

.menu-toggle {
	display: none;
	background: transparent;
	border: none;
	cursor: pointer;
	padding: 0.5rem;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 5px;
}
.hamburger {
	display: block;
	width: 25px;
	height: 3px;
	background-color: var(--text-color);
	border-radius: 2px;
}

.navbar .nav-links {
	list-style: none;
	display: flex;
	margin: 0;
	padding: 0;
	font-size: 1.1rem;
}
.navbar .nav-links li {
	margin-left: 20px;
}

@media (pointer: coarse) {
	.menu-toggle {
		min-height: 44px;
		min-width: 44px;
	}
	.navbar .logo,
	.navbar .nav-links a {
		min-height: 44px;
		min-width: 44px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}
}

@media (max-width: 768px) {
	.navbar .container {
		flex-direction: column;
		align-items: stretch;
	}

	.nav-header {
		width: 100%;
	}

	.menu-toggle {
		display: flex;
	}

	.navbar .nav-links {
		display: none;
		flex-direction: column;
		text-align: center;
		margin-top: 1rem;
	}

	.navbar .nav-links.is-open {
		display: flex;
	}

	.navbar .nav-links li {
		margin: 0.5rem 0;
	}
}
</style>
