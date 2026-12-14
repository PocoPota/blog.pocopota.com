// 本文の注釈番号にマウスを乗せるかキーボードでフォーカスすると、
// 番号のそばに注釈の内容を出す
const refs = document.querySelectorAll<HTMLAnchorElement>(
	"a[data-footnote-ref]",
);
const body = document.querySelector("[data-footnotes]")?.parentElement;

if (body && refs.length > 0) {
	const popover = document.createElement("div");
	popover.className = "footnote-popover";
	popover.popover = "manual";
	body.append(popover);

	let hideTimer: number | undefined;

	const show = (ref: HTMLAnchorElement) => {
		clearTimeout(hideTimer);
		const id = decodeURIComponent(ref.hash.slice(1));
		const note = document.getElementById(id)?.cloneNode(true);
		if (!(note instanceof HTMLElement)) return;
		note
			.querySelectorAll("[data-footnote-backref]")
			.forEach((backref) => backref.remove());
		popover.replaceChildren(...note.childNodes);
		popover.showPopover();

		const gap = 4;
		const margin = 16;
		const { left, top, bottom } = ref.getBoundingClientRect();
		const { offsetWidth: width, offsetHeight: height } = popover;
		const viewport = document.documentElement;
		const x = Math.min(left, viewport.clientWidth - width - margin);
		const fitsBelow = bottom + gap + height <= viewport.clientHeight;
		const y = fitsBelow ? bottom + gap : top - gap - height;
		popover.style.left = `${Math.max(x, margin) + window.scrollX}px`;
		popover.style.top = `${y + window.scrollY}px`;
	};

	const hide = () => {
		clearTimeout(hideTimer);
		popover.hidePopover();
	};

	// 番号から吹き出しへマウスを移す間に消えないよう、少し待ってから閉じる
	const hideLater = () => {
		clearTimeout(hideTimer);
		hideTimer = window.setTimeout(hide, 200);
	};

	refs.forEach((ref) => {
		ref.addEventListener("pointerenter", (event) => {
			if (event.pointerType !== "touch") show(ref);
		});
		ref.addEventListener("pointerleave", hideLater);
		ref.addEventListener("focus", () => {
			if (ref.matches(":focus-visible")) show(ref);
		});
		ref.addEventListener("blur", hideLater);
		ref.addEventListener("click", hide);
	});
	popover.addEventListener("pointerenter", () => clearTimeout(hideTimer));
	popover.addEventListener("pointerleave", hideLater);
	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape") hide();
	});
}
