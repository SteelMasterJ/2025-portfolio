import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import ProjectsView from "../ProjectsView.vue";

describe("ProjectsView", () => {
	it("renders semantic project list, external heading links, and lazy-loaded decorative images", () => {
		const wrapper = mount(ProjectsView);

		expect(wrapper.find("h1").text()).toBe("Coding Projects");
		expect(wrapper.find("h3").exists()).toBe(false);
		expect(wrapper.find("h4").exists()).toBe(false);

		const grid = wrapper.find("ul.projects-grid");
		expect(grid.exists()).toBe(true);

		const cards = grid.findAll("article.project-card");
		expect(cards.length).toBeGreaterThanOrEqual(5);

		cards.forEach((card) => {
			const link = card.find("h2 a.project-link");
			expect(link.exists()).toBe(true);
			expect(link.attributes("target")).toBe("_blank");
			expect(link.attributes("rel")).toBe("noopener noreferrer");
			expect(link.find(".sr-only").text()).toContain("opens in a new tab");

			const img = card.find("img");
			expect(img.attributes("alt")).toBe("");
			expect(img.attributes("loading")).toBe("lazy");
			expect(img.attributes("decoding")).toBe("async");
			expect(Number(img.attributes("width"))).toBeGreaterThan(0);
			expect(Number(img.attributes("height"))).toBeGreaterThan(0);

			const techList = card.find("ul.tech-specs");
			expect(techList.exists()).toBe(true);
			expect(techList.findAll("li").length).toBeGreaterThan(0);

			const icon = card.find("svg");
			expect(icon.exists()).toBe(true);
			expect(icon.attributes("aria-hidden")).toBe("true");
			expect(icon.attributes("focusable")).toBe("false");
		});
	});
});
