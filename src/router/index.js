import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: "/",
			name: "home",
			component: HomeView,
			meta: { title: "Joey Steel — Front End Software Engineer & Designer" },
		},
		{
			path: "/about",
			name: "about",
			component: () => import("../views/AboutView.vue"),
			meta: { title: "About | joeysteel.com" },
		},
		{
			path: "/projects",
			name: "projects",
			component: () => import("../views/ProjectsView.vue"),
			meta: { title: "Projects | joeysteel.com" },
		},
		{
			path: "/contact",
			name: "contact",
			component: () => import("../views/ContactView.vue"),
			meta: { title: "Contact | joeysteel.com" },
		},
		{
			path: "/:pathMatch(.*)*",
			redirect: "/",
		},
	],
});

router.afterEach((to) => {
	if (typeof document !== "undefined") {
		document.title = to.meta?.title || "joeysteel.com";
		let canonical = document.querySelector('link[rel="canonical"]');
		if (!canonical) {
			canonical = document.createElement("link");
			canonical.setAttribute("rel", "canonical");
			document.head.appendChild(canonical);
		}
		const canonicalPath = to.path === "/" ? "/" : to.path.replace(/\/+$/, "");
		canonical.setAttribute("href", `https://joeysteel.com${canonicalPath}`);
	}
});

export default router;
