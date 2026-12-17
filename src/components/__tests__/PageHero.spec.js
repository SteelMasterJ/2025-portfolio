import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import PageHero from "../PageHero.vue";

describe("PageHero", () => {
	it("renders title as h1, subtitle as paragraph, and hides decorative svg", () => {
		const wrapper = mount(PageHero, {
			props: {
				title: "Contact",
				subtitle: "A few links and ways to get in touch",
			},
		});

		expect(wrapper.find("h1").text()).toBe("Contact");
		expect(wrapper.find("p.page-subtitle").text()).toBe("A few links and ways to get in touch");
		expect(wrapper.find("h3").exists()).toBe(false);

		const svg = wrapper.find("svg");
		expect(svg.attributes("aria-hidden")).toBe("true");
		expect(svg.attributes("focusable")).toBe("false");
		expect(svg.attributes("role")).toBeUndefined();
	});
});
