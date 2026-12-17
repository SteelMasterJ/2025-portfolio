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

		expect(links).toHaveLength(3);

		const linkedin = links[0];
		expect(linkedin.attributes("href")).toBe("https://www.linkedin.com/in/joseph-steel-6271a955/");
		expect(linkedin.attributes("target")).toBe("_blank");
		expect(linkedin.attributes("rel")).toBe("noopener noreferrer");
		expect(linkedin.find(".sr-only").text()).toContain("opens in a new tab");

		const resume = links[1];
		expect(resume.attributes("target")).toBe("_blank");
		expect(resume.attributes("rel")).toBe("noopener noreferrer");
		expect(resume.find(".sr-only").text()).toContain("opens in a new tab");

		const email = links[2];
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
