import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import router from "../index.js";
import App from "../../App.vue";

describe("router and App shell", () => {
	it("updates document.title and canonical link per route and redirects unknown paths to home", async () => {
		await router.push("/about");
		await router.isReady();
		expect(router.currentRoute.value.name).toBe("about");
		expect(document.title).toBe("About | joeysteel.com");
		expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
			"https://joeysteel.com/about",
		);

		await router.push("/projects");
		expect(document.title).toBe("Projects | joeysteel.com");
		expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
			"https://joeysteel.com/projects",
		);

		await router.push("/contact");
		expect(document.title).toBe("Contact | joeysteel.com");
		expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
			"https://joeysteel.com/contact",
		);

		await router.push("/does-not-exist/nested");
		expect(router.currentRoute.value.path).toBe("/");
		expect(router.currentRoute.value.name).toBe("home");
		expect(document.title).toBe("Joey Steel — Front End Software Engineer & Designer");
		expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
			"https://joeysteel.com/",
		);
	});

	it("renders a skip-to-main-content link targeting main#main-content", async () => {
		await router.push("/");
		await router.isReady();

		const wrapper = mount(App, {
			global: {
				plugins: [router],
			},
		});

		const skipLink = wrapper.find("a.skip-link");
		expect(skipLink.exists()).toBe(true);
		expect(skipLink.attributes("href")).toBe("#main-content");

		const main = wrapper.find("main#main-content");
		expect(main.exists()).toBe(true);
		expect(main.attributes("tabindex")).toBe("-1");

		wrapper.unmount();
	});
});
