import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import ContactView from "../ContactView.vue";
import { PROFILE_LINKS } from "../../data/links";

describe("ContactView", () => {
	it("uses semantic list, valid production contact links, inline icons, and proper heading hierarchy", () => {
		const wrapper = mount(ContactView);

		expect(wrapper.find("h1").text()).toBe("Contact");
		expect(wrapper.find("h3").exists()).toBe(false);
		expect(wrapper.find("h4").exists()).toBe(false);

		const grid = wrapper.find("ul.contact-grid");
		expect(grid.exists()).toBe(true);
		expect(grid.findAll("li").length).toBeGreaterThanOrEqual(5);

		const cardHeadings = wrapper.findAll(".contact-card h2");
		expect(cardHeadings.length).toBeGreaterThanOrEqual(5);

		const emailLink = wrapper.find('a[href^="mailto:"]');
		expect(emailLink.attributes("href")).toBe("mailto:joseph.steel.iv@gmail.com");
		expect(emailLink.attributes("target")).toBeUndefined();
		expect(emailLink.attributes("rel")).toBeUndefined();
		expect(emailLink.find(".sr-only").exists()).toBe(false);
		expect(emailLink.find("svg").attributes("aria-hidden")).toBe("true");

		const externalLinks = wrapper.findAll('a[target="_blank"]');
		expect(externalLinks).toHaveLength(4);
		externalLinks.forEach((link) => {
			expect(link.attributes("rel")).toBe("noopener noreferrer");
			expect(link.find(".sr-only").text()).toContain("opens in a new tab");
			const svg = link.find("svg");
			expect(svg.exists()).toBe(true);
			expect(svg.attributes("aria-hidden")).toBe("true");
			expect(svg.attributes("focusable")).toBe("false");
		});

		const linkedinLink = wrapper.find('a[href*="linkedin.com"]');
		expect(linkedinLink.attributes("href")).toBe(PROFILE_LINKS.linkedin);

		const resumeLink = wrapper.find('a[href*="docs.google.com"]');
		expect(resumeLink.attributes("href")).toBe(PROFILE_LINKS.resume);

		const githubLink = wrapper.find('a[href*="github.com"]');
		expect(githubLink.attributes("href")).toBe(PROFILE_LINKS.github);
	});
});
