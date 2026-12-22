import type { Element, ElementContent } from "hast";
import type { HastPluginDefinition } from "satteri";

const entities: Record<string, string> = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: '"',
	apos: "'",
};

const decodeEntities = (text: string) =>
	text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (match, hex, dec, name) => {
		if (hex) return String.fromCodePoint(parseInt(hex, 16));
		if (dec) return String.fromCodePoint(Number(dec));
		return entities[name] ?? match;
	});

const getAttribute = (tag: string, name: string) => {
	const match = tag.match(
		new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`, "i"),
	);
	return match && decodeEntities(match[1] ?? match[2]);
};

const fetchOgp = async (url: string) => {
	const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	const html = await res.text();
	const ogp: Record<string, string> = {};
	for (const [tag] of html.matchAll(/<meta\s[^>]*>/gi)) {
		const property = getAttribute(tag, "property");
		const content = getAttribute(tag, "content");
		if (property?.startsWith("og:") && content) ogp[property] ??= content;
	}
	if (!ogp["og:title"]) throw new Error("og:title がない");
	return {
		title: ogp["og:title"],
		description: ogp["og:description"],
		image: ogp["og:image"] && new URL(ogp["og:image"], res.url).href,
	};
};

const span = (className: string, children: ElementContent[]): Element => ({
	type: "element",
	tagName: "span",
	properties: { className: [className] },
	children,
});

// X の投稿の URL
export const tweetUrl =
	/^https:\/\/(?:www\.)?(?:twitter|x)\.com\/\w+\/status\/\d+\S*$/;

// X の公式の埋め込みコードと同じ形。記事ページで読み込む widgets.js が
// blockquote を投稿の表示に置き換える。スクリプトが動かない環境では投稿へのリンクが残る
const tweetEmbed = (href: string): Element => ({
	type: "element",
	tagName: "blockquote",
	properties: { className: ["twitter-tweet"] },
	children: [
		{
			type: "element",
			tagName: "a",
			properties: { href },
			children: [{ type: "text", value: href }],
		},
	],
});

// URL だけの段落を、リンク先の OGP を使ったカードに置き換える。X の投稿の URL は
// 埋め込みにする。OGP を取得できなかったときは、元のリンクのまま残す
export const linkCard: HastPluginDefinition = {
	name: "link-card",
	element: {
		filter: ["p"],
		async visit(node, ctx) {
			const [link] = node.children;
			if (node.children.length !== 1) return;
			if (link.type !== "element" || link.tagName !== "a") return;
			const href = link.properties?.href;
			const [text] = link.children;
			if (typeof href !== "string" || !/^https?:\/\//.test(href)) return;
			if (text?.type !== "text" || text.value !== href) return;

			if (tweetUrl.test(href)) {
				ctx.replaceNode(node, tweetEmbed(href));
				return;
			}

			try {
				const { title, description, image } = await fetchOgp(href);
				const body = [
					span("link-card-title", [{ type: "text", value: title }]),
				];
				if (description) {
					body.push(
						span("link-card-description", [
							{ type: "text", value: description },
						]),
					);
				}
				body.push(
					span("link-card-host", [{ type: "text", value: new URL(href).host }]),
				);
				const children: ElementContent[] = [span("link-card-body", body)];
				if (image) {
					children.push({
						type: "element",
						tagName: "img",
						properties: { src: image, alt: "", loading: "lazy" },
						children: [],
					});
				}
				ctx.replaceNode(node, {
					type: "element",
					tagName: "a",
					properties: { href, className: ["link-card"] },
					children,
				});
			} catch (error) {
				console.warn(`[link-card] ${href} の OGP を取得できない:`, error);
			}
		},
	},
};
