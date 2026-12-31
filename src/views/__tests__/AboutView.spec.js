import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import AboutView from "../AboutView.vue";

describe("AboutView", () => {
	it("renders all tabpanels for valid aria-controls IDREFs and toggles visibility", async () => {
		const wrapper = mount(AboutView, { attachTo: document.body });

		const tabs = wrapper.findAll('[role="tab"]');
		const panels = wrapper.findAll('[role="tabpanel"]');
		expect(panels).toHaveLength(3);

		tabs.forEach((tab) => {
			const controlsId = tab.attributes("aria-controls");
			expect(wrapper.find(`#${controlsId}`).exists()).toBe(true);
		});

		const overviewPanel = wrapper.find("#about-panel-overview");
		const skillsPanel = wrapper.find("#about-panel-skills");
		const morePanel = wrapper.find("#about-panel-more");

		expect(wrapper.find("header.about-page-top").exists()).toBe(true);
		expect(overviewPanel.attributes("aria-labelledby")).toBe("about-tab-overview");
		expect(overviewPanel.isVisible()).toBe(true);
		expect(skillsPanel.isVisible()).toBe(false);
		expect(morePanel.isVisible()).toBe(false);
		expect(overviewPanel.text()).toContain("Charlottesville, VA");

		await wrapper.find("#about-tab-skills").trigger("click");
		expect(overviewPanel.isVisible()).toBe(false);
		expect(skillsPanel.isVisible()).toBe(true);
		expect(skillsPanel.attributes("aria-labelledby")).toBe("about-tab-skills");
		expect(skillsPanel.text()).toContain("My Technical and Creative Skills");

		const skillCategories = skillsPanel.findAll(".skill-category h4").map((h) => h.text());
		expect(skillCategories).toEqual([
			"Languages",
			"Frameworks & Libraries",
			"UI, Design & Accessibility",
			"Testing & Tools",
			"AI & Agentic Workflows",
		]);

		const skillLists = skillsPanel.findAll("ul.skills-list");
		expect(skillLists).toHaveLength(5);
		skillLists.forEach((list) => {
			expect(list.attributes("role")).toBe("list");
		});

		const skillItems = skillsPanel.findAll(".skills-list li").map((li) => li.text().trim());
		expect(new Set(skillItems).size).toBe(skillItems.length);

		await wrapper.find("#about-tab-more").trigger("click");
		expect(skillsPanel.isVisible()).toBe(false);
		expect(morePanel.isVisible()).toBe(true);
		expect(morePanel.attributes("aria-labelledby")).toBe("about-tab-more");
		expect(morePanel.text()).toContain("Ranger/Bard");

		const externalLinks = morePanel.findAll('a[target="_blank"]');
		expect(externalLinks).toHaveLength(2);
		externalLinks.forEach((link) => {
			expect(link.attributes("rel")).toBe("noopener noreferrer");
			expect(link.find(".sr-only").text()).toContain("opens in a new tab");
			const svg = link.find("svg");
			expect(svg.exists()).toBe(true);
			expect(svg.attributes("aria-hidden")).toBe("true");
		});

		wrapper.unmount();
	});
});
