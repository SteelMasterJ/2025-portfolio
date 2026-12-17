import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { createMemoryHistory, createRouter } from "vue-router";
import TheNavbar from "../TheNavbar.vue";

const createTestRouter = async () => {
	const router = createRouter({
		history: createMemoryHistory(),
		routes: [
			{ path: "/", component: { template: "<div>Home</div>" } },
			{ path: "/about", component: { template: "<div>About</div>" } },
			{ path: "/projects", component: { template: "<div>Projects</div>" } },
			{ path: "/contact", component: { template: "<div>Contact</div>" } },
		],
	});
	await router.push("/");
	await router.isReady();
	return router;
};

const mountNavbar = async (options = {}) => {
	const router = await createTestRouter();
	const wrapper = mount(TheNavbar, {
		global: {
			plugins: [router],
		},
		...options,
	});
	return { wrapper, router };
};

describe("TheNavbar", () => {
	it("renders primary navigation landmark and accessible toggle button", async () => {
		const { wrapper } = await mountNavbar();
		const nav = wrapper.find("nav");
		const toggle = wrapper.find("button.menu-toggle");

		expect(nav.attributes("aria-label")).toBe("Primary");
		expect(toggle.attributes("type")).toBe("button");
		expect(toggle.attributes("aria-expanded")).toBe("false");
		expect(toggle.attributes("aria-controls")).toBe("primary-nav-links");
		expect(wrapper.find("#primary-nav-links").exists()).toBe(true);

		const bars = toggle.findAll(".hamburger");
		expect(bars).toHaveLength(3);
		bars.forEach((bar) => {
			expect(bar.attributes("aria-hidden")).toBe("true");
		});
	});

	it("toggles menu state when clicking the toggle button and closes on link click", async () => {
		const { wrapper } = await mountNavbar();
		const toggle = wrapper.find("button.menu-toggle");
		const list = wrapper.find("#primary-nav-links");

		await toggle.trigger("click");
		expect(toggle.attributes("aria-expanded")).toBe("true");
		expect(list.classes()).toContain("is-open");

		await list.find("a").trigger("click");
		expect(toggle.attributes("aria-expanded")).toBe("false");
		expect(list.classes()).not.toContain("is-open");
	});

	it("closes the open menu on Escape even when focus is outside nav and restores focus", async () => {
		const outsideButton = document.createElement("button");
		document.body.appendChild(outsideButton);

		const { wrapper } = await mountNavbar({ attachTo: document.body });
		const toggle = wrapper.find("button.menu-toggle");

		await toggle.trigger("click");
		expect(toggle.attributes("aria-expanded")).toBe("true");

		outsideButton.focus();
		expect(document.activeElement).toBe(outsideButton);

		window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
		await wrapper.vm.$nextTick();

		expect(toggle.attributes("aria-expanded")).toBe("false");
		expect(document.activeElement).toBe(toggle.element);

		wrapper.unmount();
		outsideButton.remove();
	});

	it("closes the open menu when an external route navigation occurs", async () => {
		const { wrapper, router } = await mountNavbar();
		const toggle = wrapper.find("button.menu-toggle");

		await toggle.trigger("click");
		expect(toggle.attributes("aria-expanded")).toBe("true");

		await router.push("/projects");
		await wrapper.vm.$nextTick();

		expect(toggle.attributes("aria-expanded")).toBe("false");
	});
});
