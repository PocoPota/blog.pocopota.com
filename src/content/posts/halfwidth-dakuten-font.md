---
title: "Google Fonts で半角カナの「ｸﾞ」だけ別のフォントになる"
date: 2027-01-01T00:00:00+09:00
thumbnail: /images/posts/halfwidth-dakuten-font/ogp.png
description: "Google Fonts の和文フォントで、濁点・半濁点の付いた半角カナだけが別のフォントで表示される原因と対処法を紹介します。"
---

「[2026年まとめ](/2026-summary/)」の記事に「梅雨ｴｸﾞｲ！」と書いたところ、なぜか「ｸﾞ」だけ太くなっていました。

<figure>
	<img src="/images/posts/halfwidth-dakuten-font/before.png" alt="「梅雨ｴｸﾞｲ！」の表示。「ｸﾞ」だけ線が太い" />
	<figcaption>「ｸﾞ」だけ太い</figcaption>
</figure>

このブログの本文には Google Fonts の Zen Kaku Gothic New を使っています。
Chrome の開発者ツールで実際に使われているフォントを調べてみると、「ｸﾞ」だけヒラギノ角ゴになっていました。

| 文字          | 表示に使われたフォント      |
| ------------- | --------------------------- |
| ｴ、ｲ          | Zen Kaku Gothic New Regular |
| ｸﾞ            | ヒラギノ角ゴ W4             |
| ｸ（濁点なし） | Zen Kaku Gothic New Regular |

Zen Kaku Gothic New には、「ｸ」のグリフも「&#x2060;ﾞ」のグリフもちゃんと入っています。
それなのに「ｸﾞ」だけ別のフォントになるのは、半角の濁点の扱いと、Google Fonts の配信方法の組み合わせが原因でした。

なお、表示は macOS の Chrome 159 でのみ確認しています。

## 半角の「ｸﾞ」は2文字

全角の「グ」は1文字ですが、半角の「ｸﾞ」は「ｸ」（U+FF78）と「&#x2060;ﾞ」（U+FF9E）の2文字でできています。
Unicode の[文字コード表](https://www.unicode.org/charts/PDF/UFF00.pdf)を見ると、半角カナには「ｸ」のような濁点の付かない文字と、濁点「&#x2060;ﾞ」、半濁点「&#x2060;ﾟ」があるだけで、「ｸﾞ」や「ﾊﾟ」を1文字で表す文字はありません。

ただ、Unicode ではこの2文字をまとめて1つの「[書記素クラスター](https://www.unicode.org/reports/tr29/#Grapheme_Cluster_Boundaries)」として扱います。
書記素クラスターはざっくり言うと、人が1文字だと認識するまとまりのことです。

そして CSS の仕様では書記素クラスターの文字を[すべて持っているフォント](https://drafts.csswg.org/css-fonts-4/#cluster-matching)を探して、まとめて表示することになっています。
「ｸ」と「&#x2060;ﾞ」が別々のフォントになると、濁点の位置がずれてしまうおそれがあるためです。

## Google Fonts では「ｸ」と「&#x2060;ﾞ」が別のファイル

Google Fonts は、サイズの大きい和文フォントを100個以上のサブセット（一部の文字だけを入れたファイル）に分けて配信しています。
どのサブセットにどの文字が入っているかは `@font-face` の `unicode-range` に書いてあり、ブラウザはページで使われている文字に合わせて、必要なサブセットだけを読み込みます。

Zen Kaku Gothic New の CSS を見てみると、「ｸ」と「&#x2060;ﾞ」は別々のファイルに入っていました。

```css
/* [90] */
@font-face {
  font-family: "Zen Kaku Gothic New";
  src: url(/* 省略 */) format("woff2");
  unicode-range: /* 省略 */ U+ff78 /* 省略 */;
}

/* [96] */
@font-face {
  font-family: "Zen Kaku Gothic New";
  src: url(/* 省略 */) format("woff2");
  unicode-range: /* 省略 */ U+ff9e-ff9f /* 省略 */;
}
```

どちらも `font-family` の名前は同じですが、ブラウザがフォントを探すときは、`@font-face` を[1つずつ別々のフォントとして](https://drafts.csswg.org/css-fonts-4/#composite-face)見ていきます。
「ｸ」と「&#x2060;ﾞ」を両方持っている `@font-face` はないので、Chrome は `font-family` に書いた次のフォントを使います。
このブログでは次がヒラギノ角ゴなので、「ｸﾞ」だけヒラギノ角ゴになっていたわけです。

ほかの和文フォントでも同じなのか、Noto Sans JP、M PLUS 1p、Zen Maru Gothic、Shippori Mincho の `unicode-range` も調べてみました。
どのフォントも、濁点・半濁点の付く半角カナ（「ｳ」、カ行、サ行、タ行、ハ行）は、「&#x2060;ﾞ」「&#x2060;ﾟ」とは別のファイルに入っていました。

<aside>

**かぎ括弧も巻き込まれる**

半角の濁点は、直前の文字がカナでなくても、その文字と[1つの書記素クラスター](https://www.unicode.org/reports/tr29/#GB9)になります。

たとえばこの記事では、「ｸ」と「&#x2060;ﾞ」のように、濁点だけをかぎ括弧で囲んで書いている所が何度も出てきます。
これをそのまま書くと、濁点とその直前にある始めのかぎ括弧が1つの書記素クラスターになり、かぎ括弧までヒラギノ角ゴになってしまいます。

そこで、かぎ括弧と濁点の間に、目に見えない文字の U+2060（WORD JOINER）を入れています。
本来はその位置での改行を防ぐための文字ですが、間に入れると書記素クラスターが分かれ、かぎ括弧も濁点も Zen Kaku Gothic New で表示されます。

```html
<!-- そのまま書く：「 と濁点がヒラギノ角ゴになる -->
「ｸ」と「ﾞ」

<!-- U+2060 を入れる：どちらも Zen Kaku Gothic New になる -->
「ｸ」と「&#x2060;ﾞ」
```

</aside>

## 対処法

「ｸ」と「&#x2060;ﾞ」が別々のファイルに入っているのが原因なので、同じファイルに入れてしまえば解決です。

Google Fonts では、URL に [`text=`](https://developers.google.com/fonts/docs/css2) を付けると、指定した文字だけが入った1つのファイルを配信してくれます。
そこで、いつもの CSS のあとに、使いたい半角カナを `text=` で指定した CSS も読み込みます。

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New&display=swap"
/>
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New&text=ｴｸﾞｲ&display=swap"
/>
```

<figure>
	<img src="/images/posts/halfwidth-dakuten-font/after.png" alt="「梅雨ｴｸﾞｲ！」の表示。「ｸﾞ」の線が前後の「ｴ」「ｲ」と同じように細い" />
	<figcaption>text= で「ｴｸﾞｲ」を読み込んだあと</figcaption>
</figure>

無事「ｸﾞ」も Zen Kaku Gothic New になりました。
`text=` の CSS にも `unicode-range` が付いているので、指定していない文字は、これまでどおり通常の CSS のほうで表示されます。

ただし、この方法が使えるのは、フォントが半角カナのグリフを持っている場合だけです。
たとえば、このブログの見出しに使っている Shippori Mincho には、半角カナのグリフがありません。
この記事の見出しでは「ｸﾞ」だけが浮いて見えませんが、それは半角カナがすべて、次のフォントのヒラギノ明朝で表示されているためです。

ちなみに、半角にこだわらないなら、全角で「グ」と書くのが一番簡単です。

## 参考文献

- [CSS Fonts Module Level 4｜W3C](https://drafts.csswg.org/css-fonts-4/)
- [UAX #29: Unicode Text Segmentation｜Unicode](https://www.unicode.org/reports/tr29/)
- [CSS API update｜Google Fonts](https://developers.google.com/fonts/docs/css2)
