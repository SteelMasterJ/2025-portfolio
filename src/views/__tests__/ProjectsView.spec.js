import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import ProjectsView from "../ProjectsView.vue";

describe("ProjectsView", () => {
	it("renders semantic project list, external heading links, featured cards, and decorative images", () => {
		const wrapper = mount(ProjectsView);

		expect(wrapper.find("h1").text()).toBe("Coding Projects");
		expect(wrapper.find("h3").exists()).toBe(false);
		expect(wrapper.find("h4").exists()).toBe(false);

		const grid = wrapper.find("ul.projects-grid");
		expect(grid.exists()).toBe(true);

		const cards = grid.findAll("article.project-card");
		expect(cards.length).toBe(8);

		const titles = cards.map((card) =>
			card.find("h2 a.project-link").text().replace(" (opens in a new tab)", "").trim(),
		);
		expect(titles).toEqual([
			"SaveOHill.com",
			"@steelmasterj/js-components",
			"@steelmasterj/js-components-angular",
			"@steelmasterj/js-components-react",
			"Graham Stock Number V2",
			"This Portfolio Site",
			"Old Portfolio",
			"Poke Dragger",
		]);
		expect(titles).not.toContain("Shopping Cart App");
		expect(titles).not.toContain("Stock Number");

		expect(cards[0].classes()).toContain("project-card--featured");
		expect(cards[0].find("h2 a.project-link").attributes("href")).toBe("https://saveohill.com/");
		expect(cards[0].find(".project-badge").exists()).toBe(true);
		expect(cards[0].find("img").attributes("style")).toContain("object-position: top center");

		expect(cards[1].classes()).toContain("project-card--featured");
		expect(cards[1].find("h2 a.project-link").attributes("href")).toBe(
			"https://www.npmjs.com/package/@steelmasterj/js-components",
		);
		expect(cards[1].find(".project-badge").exists()).toBe(true);
		expect(cards[1].find("img").attributes("style")).toContain("object-position: top center");

		expect(cards[2].classes()).toContain("project-card--featured");
		expect(cards[2].find("h2 a.project-link").attributes("href")).toBe(
			"https://www.npmjs.com/package/@steelmasterj/js-components-angular",
		);
		expect(cards[2].find(".project-badge").exists()).toBe(true);
		expect(cards[2].find("img").attributes("style")).toContain("object-position: top center");

		expect(cards[3].classes()).toContain("project-card--featured");
		expect(cards[3].find("h2 a.project-link").attributes("href")).toBe(
			"https://www.npmjs.com/package/@steelmasterj/js-components-react",
		);
		expect(cards[3].find(".project-badge").exists()).toBe(true);
		expect(cards[3].find("img").attributes("style")).toContain("object-position: top center");

		expect(cards[4].find("h2 a.project-link").attributes("href")).toBe(
			"https://graham-stock-number-v2.netlify.app/",
		);
		expect(cards[4].find("img").attributes("src")).toContain("graham-stock-number-v2.svg");
		expect(cards[4].find("img").attributes("style")).toContain("object-fit: contain");

		const allImages = cards.map((card) => card.find("img").attributes("src"));
		expect(new Set(allImages).size).toBe(cards.length);

		cards.slice(4).forEach((card) => {
			expect(card.classes()).not.toContain("project-card--featured");
			expect(card.find(".project-badge").exists()).toBe(false);
		});

		cards.forEach((card, index) => {
			const link = card.find("h2 a.project-link");
			expect(link.exists()).toBe(true);
			expect(link.attributes("target")).toBe("_blank");
			expect(link.attributes("rel")).toBe("noopener noreferrer");
			expect(link.find(".sr-only").text()).toContain("opens in a new tab");

			const img = card.find("img");
			expect(img.attributes("alt")).toBe("");
			expect(img.attributes("loading")).toBe(index === 0 ? "eager" : "lazy");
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
