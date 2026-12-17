import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import NavSlider from "../NavSlider.vue";

const navItems = [
	{ id: "overview", name: "overview" },
	{ id: "skills", name: "skills" },
	{ id: "more", name: "a little more" },
];

describe("NavSlider", () => {
	it("renders WAI-ARIA tablist and tabs with roving tabindex", () => {
		const wrapper = mount(NavSlider, {
			props: {
				modelValue: "overview",
				navItems,
				ariaLabel: "About sections",
			},
		});

		const tablist = wrapper.find('[role="tablist"]');
		expect(tablist.exists()).toBe(true);
		expect(tablist.attributes("aria-label")).toBe("About sections");

		const tabs = wrapper.findAll('[role="tab"]');
		expect(tabs).toHaveLength(3);

		expect(tabs[0].attributes("type")).toBe("button");
		expect(tabs[0].attributes("id")).toBe("tab-overview");
		expect(tabs[0].attributes("aria-selected")).toBe("true");
		expect(tabs[0].attributes("aria-controls")).toBe("panel-overview");
		expect(tabs[0].attributes("tabindex")).toBe("0");

		expect(tabs[1].attributes("aria-selected")).toBe("false");
		expect(tabs[1].attributes("tabindex")).toBe("-1");
	});

	it("emits update:modelValue when a tab is clicked", async () => {
		const wrapper = mount(NavSlider, {
			props: {
				modelValue: "overview",
				navItems,
			},
		});

		const tabs = wrapper.findAll('[role="tab"]');
		await tabs[1].trigger("click");

		expect(wrapper.emitted("update:modelValue")).toEqual([["skills"]]);
	});

	it("supports ArrowRight, ArrowLeft, Home, and End keyboard navigation and moves focus", async () => {
		const wrapper = mount(NavSlider, {
			props: {
				modelValue: "overview",
				navItems,
			},
			attachTo: document.body,
		});

		const tabs = wrapper.findAll('[role="tab"]');

		await tabs[0].trigger("keydown", { key: "ArrowRight" });
		expect(wrapper.emitted("update:modelValue")[0]).toEqual(["skills"]);
		expect(document.activeElement).toBe(tabs[1].element);

		await tabs[0].trigger("keydown", { key: "ArrowLeft" });
		expect(wrapper.emitted("update:modelValue")[1]).toEqual(["more"]);
		expect(document.activeElement).toBe(tabs[2].element);

		await tabs[1].trigger("keydown", { key: "End" });
		expect(wrapper.emitted("update:modelValue")[2]).toEqual(["more"]);
		expect(document.activeElement).toBe(tabs[2].element);

		await tabs[2].trigger("keydown", { key: "Home" });
		expect(wrapper.emitted("update:modelValue")[3]).toEqual(["overview"]);
		expect(document.activeElement).toBe(tabs[0].element);

		wrapper.unmount();
	});

	it("keeps the first tab keyboard-focusable when modelValue does not match any item", () => {
		const wrapper = mount(NavSlider, {
			props: {
				modelValue: "nonexistent",
				navItems,
			},
		});

		const tabs = wrapper.findAll('[role="tab"]');
		expect(tabs[0].attributes("tabindex")).toBe("0");
		expect(tabs[1].attributes("tabindex")).toBe("-1");
		expect(tabs[2].attributes("tabindex")).toBe("-1");
	});

	it("prefixes tab and aria-controls IDs when idPrefix is provided", () => {
		const wrapper = mount(NavSlider, {
			props: {
				modelValue: "overview",
				navItems,
				idPrefix: "profile",
			},
		});

		const firstTab = wrapper.find('[role="tab"]');
		expect(firstTab.attributes("id")).toBe("profile-tab-overview");
		expect(firstTab.attributes("aria-controls")).toBe("profile-panel-overview");
	});
});
