// @ts-check
import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { loadDefaultJapaneseParser } from "budoux";

import { linkCard } from "./src/lib/link-card.ts";

/** @type {import("satteri").HastPluginDefinition} */
const externalLinksInNewTab = {
	name: "external-links-in-new-tab",
	element: {
		filter: ["a"],
		visit(node, ctx) {
			const href = node.properties?.href;
			if (typeof href !== "string" || !/^https?:\/\//.test(href)) return;
			ctx.setProperty(node, "target", "_blank");
			ctx.setProperty(node, "rel", ["noopener", "noreferrer"]);
		},
	},
};

const budouxParser = loadDefaultJapaneseParser();
const headingTags = new Set(["h2", "h3", "h4", "h5", "h6"]);

// 本文の見出しのテキストを文節で区切り、間に <wbr> を入れる。
// CSS の word-break: keep-all と組み合わせて、文節の途中で改行しないようにする
/** @type {import("satteri").HastPluginDefinition} */
const headingPhrases = {
	name: "heading-phrases",
	text(node, ctx) {
		let parent = ctx.parent(node);
		while (parent?.type === "element" && !headingTags.has(parent.tagName)) {
			parent = ctx.parent(parent);
		}
		if (parent?.type !== "element") return;
		const phrases = budouxParser.parse(node.value);
		if (phrases.length < 2) return;
		/** @type {import("hast").ElementContent[]} */
		const children = [];
		phrases.forEach((value, i) => {
			if (i > 0) {
				children.push({
					type: "element",
					tagName: "wbr",
					properties: {},
					children: [],
				});
			}
			children.push({ type: "text", value });
		});
		ctx.replaceNode(node, children);
	},
};

// https://astro.build/config
export default defineConfig({
	site: "https://blog.pocopota.com",
	trailingSlash: "always",
	integrations: [sitemap()],
	markdown: {
		processor: satteri({
			hastPlugins: [linkCard, externalLinksInNewTab, headingPhrases],
		}),
		shikiConfig: {
			theme: "github-light",
		},
	},
});
