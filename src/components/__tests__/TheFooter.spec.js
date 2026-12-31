import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import TheFooter from "../TheFooter.vue";

describe("TheFooter", () => {
	it("renders the current year in copyright text", () => {
		const wrapper = mount(TheFooter);
		const year = new Date().getFullYear();

		expect(wrapper.text()).toContain(`joeysteel.com ©${year}`);
	});

	it("renders external links with rel=noopener noreferrer and decorative icons", () => {
		const wrapper = mount(TheFooter);
		const links = wrapper.findAll("a");

		expect(links).toHaveLength(4);

		const github = links[0];
		expect(github.attributes("href")).toBe("https://github.com/steelmasterj");
		expect(github.attributes("target")).toBe("_blank");
		expect(github.attributes("rel")).toBe("noopener noreferrer");
		expect(github.find(".sr-only").text()).toContain("opens in a new tab");
		expect(github.find("svg").attributes("aria-hidden")).toBe("true");

		const linkedin = links[1];
		expect(linkedin.attributes("href")).toBe("https://www.linkedin.com/in/joseph-steel-6271a955/");
		expect(linkedin.attributes("target")).toBe("_blank");
		expect(linkedin.attributes("rel")).toBe("noopener noreferrer");
		expect(linkedin.find(".sr-only").text()).toContain("opens in a new tab");

		const resume = links[2];
		expect(resume.attributes("href")).toBe(
			"https://docs.google.com/document/d/1NJa5NKJ5-1IcAeFOGj-deoc66SPr08ywWLmdbXb8kEY/edit?usp=sharing",
		);
		expect(resume.attributes("target")).toBe("_blank");
		expect(resume.attributes("rel")).toBe("noopener noreferrer");
		expect(resume.find(".sr-only").text()).toContain("opens in a new tab");

		const email = links[3];
		expect(email.attributes("href")).toBe("mailto:joseph.steel.iv@gmail.com");
		expect(email.attributes("target")).toBeUndefined();
		expect(email.find(".sr-only").exists()).toBe(false);

		const icons = wrapper.findAll("img");
		expect(icons).toHaveLength(3);
		icons.forEach((icon) => {
			expect(icon.attributes("alt")).toBe("");
			expect(icon.attributes("aria-hidden")).toBe("true");
		});
	});
});
