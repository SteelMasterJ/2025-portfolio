import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import ProjectsView from "../ProjectsView.vue";

describe("ProjectsView", () => {
	it("renders proper heading hierarchy and lazy-loaded sized project images", () => {
		const wrapper = mount(ProjectsView);

		expect(wrapper.find("h1").text()).toBe("Coding Projects");
		expect(wrapper.find("h3").exists()).toBe(false);
		expect(wrapper.find("h4").exists()).toBe(false);

		const cards = wrapper.findAll(".project-card");
		expect(cards.length).toBeGreaterThanOrEqual(5);

		cards.forEach((card) => {
			expect(card.find("h2").exists()).toBe(true);
			const img = card.find("img");
			expect(img.attributes("loading")).toBe("lazy");
			expect(img.attributes("decoding")).toBe("async");
			expect(Number(img.attributes("width"))).toBeGreaterThan(0);
			expect(Number(img.attributes("height"))).toBeGreaterThan(0);
		});
	});
});
