// 本文の画像をクリックすると、画面いっぱいまで拡大して出す
const article = document.querySelector("[data-article-body]");
// リンクの中の画像は、クリックでリンク先へ移動できるように対象から外す
const images = article?.querySelectorAll<HTMLImageElement>("img:not(a img)");

if (article && images && images.length > 0) {
	const dialog = document.createElement("dialog");
	dialog.className = "image-zoom-dialog";
	dialog.ariaLabel = "拡大画像";
	const zoomed = document.createElement("img");
	const close = document.createElement("button");
	close.type = "button";
	close.ariaLabel = "閉じる";
	close.textContent = "×";
	dialog.append(zoomed, close);
	article.append(dialog);

	images.forEach((image) => {
		const open = document.createElement("button");
		open.type = "button";
		open.className = "image-zoom";
		open.ariaLabel = `画像を拡大: ${image.alt}`;
		image.replaceWith(open);
		open.append(image);
		open.addEventListener("click", () => {
			zoomed.src = image.src;
			zoomed.alt = image.alt;
			dialog.showModal();
		});
	});
	// ×ボタン、画像、画像の外側のどこをクリックしても閉じる
	dialog.addEventListener("click", () => dialog.close());
}
