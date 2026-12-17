import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import AboutView from "../AboutView.vue";

describe("AboutView", () => {
	it("switches tabpanels when selecting NavSlider tabs", async () => {
		const wrapper = mount(AboutView);

		let panel = wrapper.find('[role="tabpanel"]');
		expect(panel.attributes("id")).toBe("panel-overview");
		expect(panel.attributes("aria-labelledby")).toBe("tab-overview");
		expect(panel.text()).toContain("Charlottesville, VA");

		await wrapper.find("#tab-skills").trigger("click");
		panel = wrapper.find('[role="tabpanel"]');
		expect(panel.attributes("id")).toBe("panel-skills");
		expect(panel.attributes("aria-labelledby")).toBe("tab-skills");
		expect(panel.text()).toContain("My Technical and Creative Skills");

		await wrapper.find("#tab-more").trigger("click");
		panel = wrapper.find('[role="tabpanel"]');
		expect(panel.attributes("id")).toBe("panel-more");
		expect(panel.attributes("aria-labelledby")).toBe("tab-more");
		expect(panel.text()).toContain("Ranger/Bard");

		const externalLinks = panel.findAll('a[target="_blank"]');
		expect(externalLinks).toHaveLength(2);
		externalLinks.forEach((link) => {
			expect(link.attributes("rel")).toBe("noopener noreferrer");
		});
	});
});
