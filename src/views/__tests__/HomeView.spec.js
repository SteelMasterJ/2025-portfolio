import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import HomeView from "../HomeView.vue";

describe("HomeView", () => {
	it("renders hero heading, navigation links, and introduction copy", () => {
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

		expect(wrapper.find(".lower-home p").text()).toContain("web developer, designer, and artist");
	});
});
