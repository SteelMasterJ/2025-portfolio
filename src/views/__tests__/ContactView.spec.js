import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import ContactView from "../ContactView.vue";

describe("ContactView", () => {
	it("uses valid production contact links and proper heading hierarchy", () => {
		const wrapper = mount(ContactView);

		expect(wrapper.find("h1").text()).toBe("Contact");
		expect(wrapper.find("h3").exists()).toBe(false);
		expect(wrapper.find("h4").exists()).toBe(false);

		const cardHeadings = wrapper.findAll(".contact-card h2");
		expect(cardHeadings.length).toBeGreaterThanOrEqual(5);

		const emailLink = wrapper.find('a[href^="mailto:"]');
		expect(emailLink.attributes("href")).toBe("mailto:joseph.steel.iv@gmail.com");
		expect(emailLink.attributes("target")).toBeUndefined();
		expect(emailLink.attributes("rel")).toBeUndefined();

		const externalLinks = wrapper.findAll('a[target="_blank"]');
		expect(externalLinks).toHaveLength(4);
		externalLinks.forEach((link) => {
			expect(link.attributes("rel")).toBe("noopener noreferrer");
		});

		const linkedinLink = wrapper.find('a[href*="linkedin.com"]');
		expect(linkedinLink.attributes("href")).toBe(
			"https://www.linkedin.com/in/joseph-steel-6271a955/"
		);
	});
});
