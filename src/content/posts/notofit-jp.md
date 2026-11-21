---
title: "Outfit と Noto Sans JP の混植フォントを作った話"
date: 2026-10-14T12:00:00+09:00
---

直近で実装を担当した筑波大学学園祭「雙峰祭」の公式 Web サイトでは、Outfit と Noto Sans JP[^favorite]を用いました〜

## 和欧混植の基本
まずは Web フォントに限らず、和欧混植をする上で知っておくべき基本的な事項を簡単に紹介します。

### 混植とは

フォントにおける混植とは、複数の異なるフォントを組み合わせて使うことです。

日本語の文字組みでは、和文フォントをベースに、アルファベットは別の欧文フォントを使うことが多々あります。これを和欧混植と呼びます。

今回のプロジェクトでは和欧混植を行い、和文フォントとして Noto Sans JP を、欧文フォントとして Outfit を用いることにしました。[^coupling]

![Noto Sans JP と Outfit のサンプル](/images/posts/notofit-jp/fonts.png)

Adobe 製品では、「合成フォント」という機能で混植を設定できます。[^hiragino]

### 和文と欧文の作りの違い

和文フォントは仮想ボディと呼ばれる正方形の枠を基準に作られています。
漢字やかなはこの枠に収まるように作られ、どの文字も同じ全角の幅を持ちます。

一方、欧文フォントはベースラインを基準に作られています。
文字ごとに幅が異なり（プロポーショナル）、大文字と小文字で高さもまちまちです。

![和文は同じ大きさの仮想ボディを並べ、欧文は文字ごとの幅でベースラインにそろえることを示した図](/images/posts/notofit-jp/structure.png)

この作りの違いが、欧文の大きさや上下位置、詰め方、和欧間のアキなど、和欧混植で気をつける点のもとになります。

### 欧文の大きさと位置

和文と欧文を同じ文字サイズで並べると、欧文が小さく見えます。

![欧文に Afacad を使い、同じ文字サイズのままの混植と、欧文を 115% に拡大した混植の比較](/images/posts/notofit-jp/adjust.png)

欧文の大きさの印象は小文字の高さ（エックスハイト）でおおむね決まります。
和文の字面は欧文の大文字に近い高さなので、小文字の多い欧文は和文より小さく見えます。

![Afacad と Noto Sans JP を同じ文字サイズで並べ、漢字の字面の上端・キャップハイト・エックスハイト・ベースラインに線を引いた図](/images/posts/notofit-jp/size.png)

ただし、大文字はカウンター（ふところ）が広いので、大きくしすぎると今度は大文字が目立ちます。
そのため、欧文は少しだけ大きくして釣り合いをとります。

上下の位置も合わせます。
欧文の小文字は上側が空くので、ベースラインを和文の字面の下端にそろえると欧文が下がって見えます。そこで、欧文のベースラインは字面の下端より少し高い位置に置きます。

最後に太さを合わせます。
欧文は大きくした分だけ線も太く見えるので、和文と並べながら欧文のウェイトを調整します。

ちなみに、和文フォントに入っている欧文（従属欧文）は、和文と組み合わせる前提で大きさや位置が調整されています。

### 文字詰め

文字詰めとは文字と文字の間隔を調整することです。
和文は仮想ボディ同士をすき間なく並べるベタ組みが基本ですが、かなや約物は字面が小さいものが多く、間が空いて見えます。

そこで、フォントに入っている1文字ごとの幅の情報を使って詰めます。
これをプロポーショナルメトリクスと呼び、主に和文で使います。

![ベタ組みと詰め組みの比較。枠は各文字が占める幅](/images/posts/notofit-jp/beta.png)

約物は字面が半角ほどの幅で、前後のアキを含めて全角の幅で組むのが基本です。
約物が続く所やキャプションのような狭い所では、このアキを詰めます。

欧文でも「AV」「WA」のような組み合わせは間が空いて見えるため、組み合わせごとの詰めの量がフォントに設定されています。
これをペアカーニングと呼び、和文フォントにも入っているものがあります。[^ap-otf]

![Outfit でのペアカーニングなし・ありの比較](/images/posts/notofit-jp/kern.png)

ほかに、選んだ範囲を一律に詰めるトラッキングや、1か所ずつ手で詰めるカーニングもあります。

<!-- p90-95, p145-147 -->

### 和欧間のアキ

和文は余白を持たせた字面を敷き並べて組むので、字間にゆとりがあります。
一方、欧文は文字を詰めて組むので、和文より字間が狭く感じられます。

この2つが隣り合うと境目が詰まって見えるので、和文と欧文の間にはアキを入れます。
[JLreq](https://www.w3.org/TR/jlreq/?lang=ja#handling_of_western_text_in_japanese_text_using_proportional_western_fonts) ではアキの量を四分（全角の4分の1）としています。

![和欧間のアキなし・四分アキの比較](/images/posts/notofit-jp/aki.png)

<!-- ツメ・グリフ単位の上下位置 -->

### その他

見出しなどの目立つ部分では、括弧や句読点、拗促音を小さくするといった細かな調整をすることもあります。

## Web で混植を実現する

<!--
ブラウザごとの対応や既定も書く
ドキュメントのリンクも貼る
仕様が揺れている点などはissue等で議論されている場所も貼る
必要に応じてサンプルも入れる
対応状況は節の最後に1つの表にまとめる（プロパティ／前半の対応項目／Chrome・Safari・Firefox）
-->

ここからは、前半で紹介した調整を CSS でどこまで実現できるかを、同じ順に見ていきます。

### フォントを組み合わせる

<!--
- font-family のフォールバック
- @font-face と unicode-range（欧文の範囲だけ別フォントにする）
-->

CSS で混植をするいちばん簡単な方法は、`font-family` に欧文フォント、和文フォントの順で並べることです。

```css
body {
  font-family: "Outfit", "Noto Sans JP", sans-serif;
}
```

ブラウザは文字ごとに、そのグリフを持つフォントをリストの先頭から探します。
Outfit には日本語のグリフがないので、日本語は次の Noto Sans JP にフォールバックして表示されます。

ただし、この方法では欧文フォントにある文字はすべて欧文フォントで表示されます。
欧文フォントが持っている引用符や記号も、和文の中で欧文フォントのグリフになります。

どの文字をどちらのフォントで表示するかを決めたいときは、[`@font-face`](https://developer.mozilla.org/ja/docs/Web/CSS/@font-face) で1つのフォントファミリーを定義し、欧文フォントの範囲を [`unicode-range`](https://developer.mozilla.org/ja/docs/Web/CSS/@font-face/unicode-range) で指定します。

```css
@font-face {
  font-family: "Mix";
  src: url("/fonts/NotoSansJP.woff2") format("woff2");
}

@font-face {
  font-family: "Mix";
  src: url("/fonts/Outfit.woff2") format("woff2");
  unicode-range: U+0021-007E; /* 基本ラテン文字（ASCII の印字可能文字） */
}

body {
  font-family: "Mix", sans-serif;
}
```

同じファミリーの中で範囲が重なる場合は、あとに定義した `@font-face` が優先されます。
この例では、ASCII の範囲は Outfit で、それ以外は Noto Sans JP で表示されます。

### 欧文の大きさと位置

<!--
和欧間の大きさ、太さ、位置の調整
- @font-face だけで済む方法
  - size-adjust
  - font-weight: @font-face の記述子として欧文側だけ変える
  - ascent-override / descent-override: アセンダー
    - 変わるのは行の高さの計算に使う値で、同じ行のグリフは共通のベースラインに並んだまま。欧文のベースラインは上げられない（要確認）→ 課題の「ベースラインの調整」につながる
- 要素を分ける方法（font-size と transform は @font-face の記述子ではないので、欧文を span で囲む必要がある）
  - font-size
  - transform: translateY
-->

`@font-face` には、フォントの見え方を調整する記述子があります。
欧文フォントの `@font-face` に書けば、欧文だけを調整できます。

#### 大きさ

[`size-adjust`](https://developer.mozilla.org/ja/docs/Web/CSS/@font-face/size-adjust) は、グリフの大きさを倍率で変えます。

```css
@font-face {
  font-family: "Mix";
  src: url("/fonts/Outfit.woff2") format("woff2");
  unicode-range: U+0020-007E;
  size-adjust: 110%;
}
```

要素の `font-size` を変えずに欧文だけを大きくできるので、前半で紹介した「欧文を少し大きくする」調整にそのまま使えます。

#### 太さ

大きくした欧文は線も太く見えるので、欧文のウェイトは和文とは別に選びます。

`@font-face` の `font-weight` は、そのフォントをどのウェイトとして扱うかを宣言する記述子です。
ウェイトごとにファイルが分かれたフォントなら、宣言するウェイトに別のウェイトのファイルを割り当てます。

```css
/* 本文（400）の欧文には Outfit の Light を使う */
@font-face {
  font-family: "Mix";
  src: url("/fonts/Outfit-Light.woff2") format("woff2");
  font-weight: 400;
  unicode-range: U+0020-007E;
}

/* 太字（700）の欧文には Outfit の SemiBold を使う */
@font-face {
  font-family: "Mix";
  src: url("/fonts/Outfit-SemiBold.woff2") format("woff2");
  font-weight: 700;
  unicode-range: U+0020-007E;
}
```

和文フォントの `@font-face` にも、同じウェイトを宣言しておきます。
ブラウザはまずウェイトで `@font-face` を絞り込むので、ウェイトが合わない和文フォントは組み合わせに入らず、和文が別のフォントで表示されてしまいます。

バリアブルフォントは1つのファイルにすべてのウェイトが入っていて、要素の `font-weight` の値がそのままウェイト軸（`wght`）の値になります。
そのため、ファイルを割り当て直す方法は使えません。

代わりに、`@font-face` の [`font-variation-settings`](https://developer.mozilla.org/ja/docs/Web/CSS/@font-face/font-variation-settings) 記述子で `wght` の値を指定します。
この記述子は `font-weight` より優先されるので、宣言したウェイトとは違う太さで表示できます。

```css
@font-face {
  font-family: "Mix";
  src: url("/fonts/Outfit[wght].woff2") format("woff2");
  font-weight: 400;
  font-variation-settings: "wght" 350;
  unicode-range: U+0020-007E;
}

@font-face {
  font-family: "Mix";
  src: url("/fonts/Outfit[wght].woff2") format("woff2");
  font-weight: 700;
  font-variation-settings: "wght" 650;
  unicode-range: U+0020-007E;
}
```

記述子で `wght` の値を固定するので、使うウェイトごとに `@font-face` を書きます。
この記述子に対応しているのは Chrome 140 以降と Firefox 62 以降で、2026年10月時点で Safari は対応していません。
Safari では、欧文が `font-weight` どおりの太さ（この例では 400 と 700）で表示されます。

#### 上下の位置

`@font-face` では欧文の上下の位置を変えられないので、欧文を要素で囲み、その要素を動かします。

```html
<p>雙峰祭の<span class="latin">Web</span>サイト</p>
```

動かし方は、実装に合わせて次の2つから選べます。

```css
/* transform で動かす */
.latin {
  display: inline-block;
  transform: translateY(-0.05em);
}

/* 相対配置で動かす */
.latin {
  position: relative;
  top: -0.05em;
}
```

`transform` はインライン要素には効かないので、`display: inline-block` と組み合わせます。
`inline-block` にした要素の中では改行されないので、長い欧文を囲むと行の折り返しが不自然になります。
相対配置なら、インライン要素のまま動かせます。

どちらの方法でも、欧文が出てくるたびにマークアップを分ける必要があります。
同じ要素に `font-size` を指定すれば、`size-adjust` の代わりに大きさも調整できます。

### 文字詰め

<!--
- font-kerning: フォントデータに含まれるカーニング。基本欧文だけだが、仮名にカーニングが効くものも存在。
  - GPOSテーブルののkernフィーチャー
- font-feature-settings
  - palt: 日本語（約物を含む）の文字詰め
    - GPOSテーブルののpaltフィーチャー
    - kernは文字間の隙間調整、paltは文字幅の調整
    - 日本語ではkernと併用（プロポーショナルにして、詰める）
  - apkn
    - paltをした上でkernする
  - halt: 約物を半角幅にする
    - paltとは同時に使わない
  - chws: 連続する約物間のアキ
- text-spacing-trim: 行頭・行末のアキ、連続する約もののアキ
- letter-spacing: つまりトラッキング
-->

#### ペアカーニング

[`font-kerning`](https://developer.mozilla.org/ja/docs/Web/CSS/font-kerning) は、フォントに入っているペアカーニングを使うかを指定します。
ペアカーニングの情報は OpenType の GPOS テーブルにある [`kern`](https://learn.microsoft.com/en-us/typography/opentype/spec/features_ko#tag-kern) フィーチャーに入っています。
主に欧文で使いますが、かなにペアカーニングが入っている和文フォントもあります。

初期値の `auto` では、カーニングを使うかどうかをブラウザが決めます。
必ず使いたいときは `normal` を指定します。

```css
body {
  font-kerning: normal;
}
```

#### 和文の詰め

和文の詰めには [`font-feature-settings`](https://developer.mozilla.org/ja/docs/Web/CSS/font-feature-settings) で OpenType フィーチャーを指定します。

```css
body {
  font-feature-settings: "palt";
}
```

和文の詰めに使う主なフィーチャーは次のとおりです。

- [`palt`](https://learn.microsoft.com/en-us/typography/opentype/spec/features_pt#tag-palt): 和文（約物を含む）を1文字ずつの幅に詰める。前半で紹介したプロポーショナルメトリクスにあたる
- [`apkn`](https://learn.microsoft.com/en-us/typography/opentype/spec/features_ae#tag-apkn): `palt` で幅を変えた文字同士に、ペアカーニングをかける
- [`halt`](https://learn.microsoft.com/en-us/typography/opentype/spec/features_fj#tag-halt): 約物を半角幅にする。`palt` とは同時に使わない
- [`chws`](https://learn.microsoft.com/en-us/typography/opentype/spec/features_ae#tag-chws): 約物が続く所のアキを詰める

`kern` が文字の組み合わせごとに間隔を調整するのに対し、`palt` は1文字ごとの幅そのものを変えます。
和文では `palt` で幅を詰めてから、`kern` や `apkn` で組み合わせごとに調整します。

どのフィーチャーもフォントに入っていなければ効きません。
また、`font-feature-settings` は `@font-face` の記述子としても書けるので、和文フォントだけに指定することもできます。

#### 約物のアキ

[`text-spacing-trim`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-spacing-trim) は、約物のアキを詰めるプロパティです。
初期値の `normal` では、約物が続く所のアキを詰めます。
行頭の始め括弧を半角にする `trim-start` や、すべての約物を全角で組む `space-all` などの値もあります。

2026年10月時点で対応しているのは Chrome 123 以降などの Chromium 系のブラウザだけで、Firefox と Safari は対応していません。
また、フォントに `halt` か `chws` が入っていないと効きません。

#### トラッキング

[`letter-spacing`](https://developer.mozilla.org/ja/docs/Web/CSS/letter-spacing) は、すべての文字の間隔を一律に広げたり詰めたりします。
前半で紹介したトラッキングにあたります。
`@font-face` には書けないので、和文と欧文で別の値にしたいときは要素を分けます。

### 和欧間のアキ

<!--
- text-autospace
  - chromiumだけ
-->

[`text-autospace`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-autospace) は、和文と欧文・数字の間にアキを入れるプロパティです。
Chrome 140、Firefox 145、Safari 18.4 で対応した新しいプロパティです。

```css
body {
  text-autospace: normal;
}
```

仕様では初期値が `normal` で、何も指定しなくてもアキが入ることになっています。
しかし Chrome・Firefox・Safari はどれも `no-autospace` を初期値として実装しているので、アキを入れるには明示的に指定します。
初期値をどうするかは [w3c/csswg-drafts#12386](https://github.com/w3c/csswg-drafts/issues/12386) で議論されています。

入るアキの量は[仕様](https://drafts.csswg.org/css-text-4/#text-autospace-property)で全角の8分の1（`0.125ic`）と決まっていて、変えられません。
JLreq の四分（全角の4分の1）より狭い値です。

## CSS だけで文字組みしようとした時の課題
（上と同じ順序で、各項目の「できないこと」を書く）
- 大きさと位置
  - ベースラインの調整
    - @font-face の ascent-override / descent-override はフォントのアセンダー・ディセンダーの値を上書きする記述子
    - 本来の用途は、Web フォントの読み込み前後でレイアウトがずれないように代替フォントの値をそろえること
    - 変わるのは行の高さの計算に使う値で、グリフを描く位置ではない。同じ行のグリフはどのフォントでも共通のベースラインに並ぶので、欧文のベースラインだけを上げることはできない
    - 対応: Chrome 87 / Firefox 89 / Safari 未対応
- 文字詰め
  - 約物のアキ
  - 個別のグリフの調整ができない（：；）
- その他
  - 括弧や句読点、拗促音を小さくする

## フォントを作るぞ！

## まとめ
- 合成Webフォント制作ツール作りたいかも
- 和文のツメは結局読みやすいのか問題。少し狭い気もする。
  - https://www.unprinted.design/articles/should-japanese-body-text-be-kerned/

## 参考文献

- [Webフォント実践ガイド](https://gihyo.jp/book/2025/978-4-297-15056-3)
- [ふつうのデザイナーのためのタイポグラフィが上手くなる本](https://www.shoeisha.co.jp/book/detail/9784798179094)
- [デザインの｢混植｣って何？ 知っているようで知らない｢混植｣の話と基本的な使い方を解説 ｜デザインを深掘り MdN](https://www.mdn.co.jp/design/BasicMethod/7314)
- [日本語の中でアルファベットを組む！ 和欧混植のポイント｜モリサワ　note編集部](https://note.morisawa.co.jp/n/na6e9f79316a8)
- [Gen Interface JP](https://github.com/yamatoiizuka/gen-interface-jp)
- [オプティカル？メトリクス？Adobeソフトの文字詰め機能を解説！](https://note.morisawa.co.jp/n/nb96702245df1)
- [日本語組版処理の要件（JLreq）｜W3C](https://www.w3.org/TR/jlreq/?lang=ja)
- [レタースペーシング タイポグラフィにおける文字間調整の考え方](https://letter-spacing.mimiguri.co.jp/)
- [「約物」のアキと調整｜モリサワ note編集部](https://note.morisawa.co.jp/n/nff5591a07714)

[^favorite]: ちなみに私が好きなフォントは 霞白藤 / 筑紫アンティークゴシック / Outfit / はるかぜ です
[^coupling]: 誰か推しフォントカップリングの話をしましょう。Outfit と Noto Sans JP もなかなか似合ってます
[^hiragino]: [【和欧混植徹底解説！後編】「合成フォント」設定で違和感なく和文と欧文を組み合わせる方法と設定サンプル集｜ヒラギノフォント公式note](https://note.screen-hiragino.jp/n/nd6b6a95a1842)
[^ap-otf]: [自動の文字詰めがより便利に！「A P-OTF」フォント｜モリサワ公式note](https://note.morisawa.co.jp/n/n77f356ee2ec9)
