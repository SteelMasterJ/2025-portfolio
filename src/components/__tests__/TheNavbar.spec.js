import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import TheNavbar from "../TheNavbar.vue";

const mountNavbar = (options = {}) =>
	mount(TheNavbar, {
		global: {
			stubs: {
				RouterLink: {
					props: ["to"],
					template: '<a :href="to" @click.prevent><slot /></a>',
				},
			},
		},
		...options,
	});

describe("TheNavbar", () => {
	it("renders primary navigation landmark and accessible toggle button", () => {
		const wrapper = mountNavbar();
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
		const wrapper = mountNavbar();
		const toggle = wrapper.find("button.menu-toggle");
		const list = wrapper.find("#primary-nav-links");

		await toggle.trigger("click");
		expect(toggle.attributes("aria-expanded")).toBe("true");
		expect(list.classes()).toContain("is-open");

		await list.find("a").trigger("click");
		expect(toggle.attributes("aria-expanded")).toBe("false");
		expect(list.classes()).not.toContain("is-open");
	});

	it("closes the open menu on Escape and returns focus to toggle button", async () => {
		const wrapper = mountNavbar({ attachTo: document.body });
		const toggle = wrapper.find("button.menu-toggle");

		await toggle.trigger("click");
		expect(toggle.attributes("aria-expanded")).toBe("true");

		await wrapper.find("nav").trigger("keydown.escape");
		expect(toggle.attributes("aria-expanded")).toBe("false");
		expect(document.activeElement).toBe(toggle.element);

		wrapper.unmount();
	});
});
