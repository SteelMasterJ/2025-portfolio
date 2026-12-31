import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import HomeView from "../HomeView.vue";

describe("HomeView", () => {
	it("renders hero heading, navigation links, portrait image, and introduction copy", () => {
		const wrapper = mount(HomeView, {
			global: {
				stubs: {
					RouterLink: {
						props: ["to"],
						template: '<a :href="to"><slot /></a>',
					},
				},
			},
		});

		const heading = wrapper.find("h1");
		expect(heading.text()).toContain("hello. i'm joey");

		const navLinks = wrapper.findAll(".nav-links a");
		expect(navLinks).toHaveLength(3);
		expect(navLinks.map((a) => a.attributes("href"))).toEqual(["/about", "/projects", "/contact"]);

		const portrait = wrapper.find(".home-hero-photo");
		expect(portrait.exists()).toBe(true);
		expect(portrait.attributes("alt")).toBe("Portrait of Joey Steel");
		expect(portrait.attributes("width")).toBe("896");
		expect(portrait.attributes("height")).toBe("1195");

		expect(wrapper.find(".lower-home p").text()).toContain(
			"Front end software engineer, UX/UI designer, and artist",
		);
	});
});
