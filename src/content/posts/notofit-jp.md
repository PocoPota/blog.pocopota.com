---
title: "Outfit と Noto Sans JP の混植フォントを作った話"
date: 2026-12-08T12:00:00+18:00
---

この記事は [jsys･kosen アドカレ 2026](https://adventar.org/calendars/13396) の8日目の記事です。  
前日は[隣人](https://x.com/ActorCrow)の[広報物ユニバーサルデザインについて考えてみたよ](https://note.com/actorcrow/n/n140995d5c75a)でした。  
そろそろ玄関前にしめ縄でも置いて、隣人にクリスマスを飛ばして正月気分になってもらいましょうかね？

jsys・kosen が活発すぎるが故、[アドカレ2](https://adventar.org/calendars/13400)、[アドカレ3](https://adventar.org/calendars/13729) も立っています。  
個性あふれるメンバーが色々書いていて面白いので、是非読んでください！

<iframe src="https://adventar.org/calendars/13396/embed" width="100%" height="362" frameborder="0" loading="lazy" style="display: block"></iframe>

---

ところで今年度、私は筑波大学学園祭「雙峰祭」の公式 Web サイトの制作、特に実装をメインで担当していました。

雙峰祭公式 Web サイトの全体に関する制作裏話的な記事は、また後日書く予定なのでお楽しみに。  
今回は、そこで使われていたフォントに焦点を絞って紹介できたらなと思います。[^favorite]

## 雙峰祭公式 Web サイトの和欧混植

今年はデザイン担当も含め、フォントや組版に気持ちがありました。  
なので、そこにも気を使っていこうと一人（？）企んでいました。

そもそも雙峰祭のテーマ「Wow!」にマッチするフォントとして、和文フォントは Noto Sans JP、欧文フォントは Outfit を選定しました。

![Noto Sans JP と Outfit のサンプル](/images/posts/notofit-jp/fonts.png)

今回のように和文と欧文で別のフォントを使うことを、和欧混植といい、通常（特に紙媒体等）混植をする際には、二つのフォントが自然に並ぶようにいくつか調整する項目があります。

- **欧文の大きさ**：欧文の文字は、同じ文字サイズの和文より小さく作られています。並べると欧文だけ小さく見えるので、欧文を拡大します
- **欧文の位置**：欧文の小文字の多くは、和文の中心より低い位置にあります。並べると欧文だけ下がって見えるので、欧文を少し上げます
- **欧文の太さ**：大きさを合わせるために欧文を拡大すると、線も一緒に太くなります。和文より太く見えるときは、欧文を細いウェイトに変えます
- **約物のアキ**：括弧や句読点などの約物は、全角の幅の半分がアキになっています。`」「`のように続くとアキが重なって広く空くので、その分を詰めます
- **和欧間のアキ**：和文と欧文の間にアキがないと、くっついて窮屈に見えます。そのため、間に少しアキを入れます

Web における和欧混植の基本知識については別記事で扱っているので、適宜ご参照ください。  
[https://blog.pocopota.com/series/web-font/](https://blog.pocopota.com/series/web-font/)

個人的に Outfit はかなり好きな欧文フォントで、この二つの組み合わせもなかなか良いと思っています。[^coupling]
しかし、上記のような調整をせずに混植すると、欧文と和文の大きさや太さなど（若干ではありますが）統一感がないことに気がつくと思います。

フォントに気持ちを入れると決めた以上、どれも無視できる調整項目ではありません。

そこで作ったのが、Noto Sans JP と Outfit を1つにまとめた和欧混植フォント「Notofit JP」です。

<figure><img src="/images/posts/notofit-jp/hero.png" alt="調整なしの混植と Notofit JP の比較" width="2520" height="600" loading="lazy" /><figcaption>上が Outfit と Noto Sans JP を並べただけ、下が Notofit JP</figcaption></figure>

- Notofit JP 紹介ページ：https://pocopota.github.io/notofit-jp/
- GitHub リポジトリ：https://github.com/PocoPota/notofit-jp

## CSS での調整と限界

フォント自体を作ると決める前は、当然 CSS での調整を試みていました。

### CSS でできること

混植の調整のうち、いくつかは CSS だけでも実現できます。

- **欧文の大きさ**：`@font-face` の `size-adjust` で、欧文フォントだけを拡大できる
- **欧文の太さ**：`@font-face` の `font-weight` で、欧文だけ別のウェイトのファイルを割り当てられる
- **和欧間のアキ**：`text-autospace` で、和文と欧文の間にアキを入れられる

ただ、これから説明する約物の詰めや欧文の位置は、CSS だけではどうも調整しきれませんでした。

### 約物の詰め

約物のアキは、[`text-spacing-trim`](https://developer.mozilla.org/ja/docs/Web/CSS/text-spacing-trim) で詰めていました。  
`text-spacing-trim` は、全角の約物が持っているアキを詰めるための CSS です。  
`」「`のように連続する約物間のアキを詰めたり、行頭の始め括弧を半角サイズにしたりできます。

ただ、`text-spacing-trim` に対応しているのは Chromium 系ブラウザだけで、Safari や Firefox には対応していませんでした。  
ブラウザ実装状況に関わらず、統一的に詰めれないかと考え、`font-feature-settings` で `chws`、`halt`、`palt` を試してみました。

どれも、フォントの中に入っているデータを使って字幅を調整する OpenType の機能（フィーチャー）です。

- [`chws`](https://learn.microsoft.com/en-us/typography/opentype/spec/features_ae#tag-chws)：約物が続いたときだけ、間のアキを詰める（例：`）、`）
- [`halt`](https://learn.microsoft.com/en-us/typography/opentype/spec/features_fj#tag-halt)：約物を、常に半角の幅にする
- [`palt`](https://learn.microsoft.com/en-us/typography/opentype/spec/features_pt#tag-palt)：かなや約物など全角で作られた文字を、1文字ずつの字面に合わせた幅に詰める

<figure><img src="/images/posts/notofit-jp/trim.png" alt="Noto Sans JP での約物の詰め方の比較" width="2300" height="1120" loading="lazy" /><figcaption>上から Chrome の既定、詰めない、halt、palt</figcaption></figure>

`chws` は、Noto Sans JP がそもそも持っていないので無反応です。  
`halt` と `palt` は、行の中にぽつんとある`、`や`。`まで半角にしちゃうので、逆に詰めすぎてしまいます。`palt` に至っては、かなや漢字まで詰めます。  
まあ、どれも各機能の仕様どおりの結果で、試すまでもなく分かることではあるのですが...

結局 Noto Sans JP の場合、CSS だけだと約物以外も含めて「全部詰める」か「詰めない」かの両極端になりがちで、ちょうどいいところを作るのは難しそうでした。  
（`chws` を持っているフォントなら、もう少しやりようはありそうですね）

### 欧文の位置

もう一つ困ったのが、欧文の垂直方向の位置調整です。  
Outfit と Noto Sans JP を素のまま並べると、欧文が和文より少し下がって見えます。  
欧文の位置を少し上げたいのですが、`@font-face` 等では特定のフォントのグリフの高さを調整する方法はありません。

さらに、Outfit の「:」は、和文と並べるとかなり低い位置にあります。  
これはコロンだけの問題なので、欧文全体を動かしても直らず、CSS でこの1文字だけを動かす方法もありません。

どうしてもやるなら、文中の Outfit で書かれる部分とコロンを1つずつ `span` で囲んで、その `span` に対して位置を調整する CSS をあてるしかありません。[^typesetting] とはいえ、全部の文を `span` で囲むのは面倒な話です。

<figure><img src="/images/posts/notofit-jp/position.png" alt="欧文の位置の比較" width="2300" height="600" loading="lazy" /><figcaption>上が Outfit と Noto Sans JP を並べただけ、下が Notofit JP</figcaption></figure>

## 設計方針

約物の詰め、欧文のベースライン、個別グリフの位置調整はどれもフォントの中身をいじらないと解決できない問題でした。

なかなか大変そうですが、当時まだデザインも出来上がっておらず、実装は手持ち無沙汰だったので、一つのフォントに合成し、調整をフォントファイル側で持つことに決めました。

作るフォントは「Notofit JP」と名付けました（Noto + Outfit）。 我ながら安直ですね。

主な方針は次の3つです。

**Noto Sans JP ベースで作る**  
フォントの指定以外をできるだけ変えずに、リプレイスできるようにします。  
そのため和文の字面の大きさ・行の高さ等は Noto Sans JP から変えず、Outfit を和文に合わせるように調整します。

**調整はフォント側で持つ**  
CSS の指定やブラウザの違いに依存せず、常に同じ結果になるようにフォント側で調整を受け持ちます。
例外として、和欧間のアキは主要3ブラウザでサポート済みの `text-autospace` を使うことにしました。

**静的フォントにする**  
Outfit も Noto Sans JP もバリアブルフォントですが、バリアブルのまま合成するには、ウェイトによるグリフの変化（`gvar`）まで統合する必要があります。  
さすがに大変そうなので、ウェイトごとの静的フォントにしました。（今後に期待）

## フォントでの調整

ここからは、実際にどのように何を調整したかなどを紹介していきます。

### 欧文の調整

Outfit を和文に合わせるため、大きさ・位置・太さを調整します。  
実際の和文と欧文の文章を見ながら、調整できるように、専用の調整ツールを作りました。

<figure><img src="/images/posts/notofit-jp/tuner.png" alt="和欧調整ツールの画面" width="3200" height="2200" loading="lazy" /><figcaption>和欧調整ツール</figcaption></figure>

以下は、ウェイト400での調整です。

**大きさと位置**  
そのまま並べると、欧文が小さく、少し低く見えます。  
Noto Sans JP と大きさを合わせるため、Outfit のフォントサイズを1.05倍に拡大しました。  
ついでに拡大するとグリフはベースラインを基準に大きくなり、和文との高さもある程度揃ったため、垂直位置の調整はほとんどしていません。

<figure><img src="/images/posts/notofit-jp/step-size.png" alt="欧文の大きさと位置の調整前後" width="2000" height="760" loading="lazy" /><figcaption>上が調整前、下が拡大後。赤線は「国」の上端と下端</figcaption></figure>

**太さ**  
フォントサイズを大きくすると、その分、線も太くなってしまいます。そのため Noto Sans JP がウェイト400なのに対し、Outfit はウェイト330を使うようにし、少し細くしています。

<figure><img src="/images/posts/notofit-jp/step-weight.png" alt="欧文の太さの調整前後" width="2000" height="760" loading="lazy" /><figcaption>上が欧文ウェイト400、下が欧文ウェイト330（和文はどちらも400）</figcaption></figure>

**個別のグリフの位置**  
他と比べて位置の低い`:`は、個別に位置を調整しました。  
欧文として自然な位置（x-height の中心）と、和文の「：」の位置を目安に、実例を見てどのくらい上にあげるかを決めました。

<figure><img src="/images/posts/notofit-jp/glyph-shift.png" alt="個別グリフ調整ツールの画面" width="2560" height="1352" loading="lazy" /><figcaption>個別グリフ調整ツール。赤が調整前の位置</figcaption></figure>

ほかにも、次の記号の位置を調整しています。

- **上げたもの**：`;`、括弧（`()` `[]` `{}`）、引用符（`"` `'`）、`*`、`/`
- **下げたもの**：`!`、`?`

<figure><img src="/images/posts/notofit-jp/step-glyph.png" alt="記号の位置の調整前後" width="2000" height="760" loading="lazy" /><figcaption>上が調整前、下が Notofit JP</figcaption></figure>

### 約物のアキ

和文フォントの約物は、全角の枠の半分が字面、残りの半分がアキになるように作られています。（たとえば`「`は右半分、`」`は左半分が字面です）  
単独で出てくるときはこのままで問題ありませんが、`」「`のように続くとアキが重なり、全角分のスペースが間にできてしまいます。

W3C の発行する日本語組版の要件 [JLreq](https://www.w3.org/TR/jlreq/?lang=ja) では、この間は二分アキ（全角の半分）とされています。  
そこで Notofit JP では、約物の字幅は全角のまま、隣り合ったときだけ [`kern`](https://learn.microsoft.com/en-us/typography/opentype/spec/features_ko#tag-kern)（特定の文字の組み合わせの間隔を調整する OpenType の機能。いわゆるカーニング）で半角分詰めることにしました。

具体的には、約物を始め括弧類・終わり括弧類・句点読点類・中点類の4つに分類し、組み合わせごとに詰める量を [`GPOS`](https://learn.microsoft.com/en-us/typography/opentype/spec/gpos) テーブル（グリフ位置を調整するための情報を入れる場所）に書き込んでいます。

<figure><img src="/images/posts/notofit-jp/yakumono.png" alt="約物のアキの比較" width="2000" height="600" loading="lazy" /><figcaption>上が全角ベタの Noto Sans JP、下が Notofit JP</figcaption></figure>

なお、Noto Sans JP にもともと入っていた `palt` と `halt` は削除しました。どちらも約物を半角にするので、残しておくと `kern` と二重に詰まるおそれがあるためです。

### かなの字幅

かなと全角英数字は、`palt` を使ったときと同じ詰まり具合になるように、字幅とグリフの左右の位置そのものを変更しました。  
CSS で `palt` を指定しなくても最初から詰まった状態になります。特に仮名を比較すると、そのつまり具合が分かりやすいと思います。

<figure><img src="/images/posts/notofit-jp/palt.png" alt="かなの字幅の比較" width="2000" height="1040" loading="lazy" /><figcaption>上が全角のまま、下が Notofit JP の字幅</figcaption></figure>

### サブセットの分割

和文フォントは文字数が多いため、どうしてもファイルサイズが大きくなってしまいます。  
そこで Google Fonts などのサービスでは、フォントをサブセット化して配信しています。

サブセット化とは、フォントに収録されている文字を小さなファイルに分けておき、必要なものだけを読み込めるようにする手法です。  
どのファイルにどの文字が入っているかを `@font-face` の [`unicode-range`](https://developer.mozilla.org/ja/docs/Web/CSS/@font-face/unicode-range) に書いておくと、ブラウザがページで使われている文字に合わせて読み込んでくれます。

このとき、よく使う文字同士を同じファイルにまとめておくほど、読み込むファイルは少なく済みます。  
そこで文字の使用頻度をもとにサブセット化されている Google Fonts の Noto Sans JP の分け方をそのまま流用しました。

なおブラウザは別ファイルにある文字同士にはカーニングが適用されないのですが、Google Fonts の分け方だと約物が11個のファイルに散らばっていたため、約物だけは一つのファイルになるように分け方を変更しています。

### フォントの合成

Outfit と Noto Sans JP の合成には、[ofl-font-baker](https://github.com/yamatoiizuka/ofl-font-baker) というツールを使いました。欧文の拡大率やベースラインの位置も、合成時に指定できます。  
それ以外の約物やかな、個別グリフの調整とサブセット化には、Python のライブラリ [fontTools](https://fonttools.readthedocs.io/) を使っています。

詳しい処理は [GitHub](https://github.com/PocoPota/notofit-jp) で公開しているので、気になる方はぜひ見てみてください。

<!-- ここまで確認済み -->

## 雙峰祭公式 Web サイトへの導入

こうしてできた Notofit JP を、雙峰祭公式 Web サイト全体のフォントとして導入しました。

<figure><img src="/images/posts/notofit-jp/site.png" alt="雙峰祭公式 Web サイトの ABOUT の画面" width="2556" height="900" loading="lazy" /><figcaption>Notofit JP を導入した雙峰祭公式 Web サイト</figcaption></figure>

### 読み込みと CSS

Notofit JP は npm のパッケージとして公開しているので、サイトではインストールして使うウェイトの CSS を読み込むだけです。

```js
import "notofit-jp/400.css";
import "notofit-jp/500.css";
import "notofit-jp/700.css";
import "notofit-jp/900.css";
```

あとはフォントを指定し、文字組みのための CSS を2つ書けば完了です。

```css
html {
  font-family: "Notofit JP", sans-serif;
  text-autospace: normal;
  font-kerning: normal;
}
```

`text-autospace` は和欧間のアキを入れるため、[`font-kerning`](https://developer.mozilla.org/ja/docs/Web/CSS/font-kerning) は約物の `kern` を効かせるために指定しています。

### ブラウザによる違い

当初は、`kern` なら CSS を書かなくてもすべてのブラウザで効くと思っていました。しかし公開直前に確認してみると、ブラウザによって約物が詰まったり詰まらなかったりしました。

<figure><img src="/images/posts/notofit-jp/kern.png" alt="kern の有無による約物の詰めの比較" width="1900" height="600" loading="lazy" /><figcaption>上が kern が効いたとき、下が効かないとき（Chrome で再現）</figcaption></figure>

Chromium ではどの組み合わせでも効きましたが、Firefox は `font-kerning: normal` を指定しないと効きません。  
WebKit では、`」「`のように間で改行できる組み合わせだと、詰まりはするものの、詰めた分の空白が後ろに余ってしまいます。[^webkit] これは CSS でもどうにもならないので、受け入れることにしました。

### ウェイトの追加

最初に公開した Notofit JP のウェイトは、400と700の2つだけでした。  
しかしサイトの制作が進むと、見出しにもっと太いウェイトを使いたくなり、結局100から900までの9つに増やしました。

<figure><img src="/images/posts/notofit-jp/weights.png" alt="Notofit JP の9つのウェイト" width="2000" height="1480" loading="lazy" /><figcaption>Notofit JP の全ウェイト</figcaption></figure>

ただ、単純に Outfit と Noto Sans JP の同じウェイト同士を合成すればいいわけではありません。  
同じ数値でも線の太さはフォントによって違いますし、その差もウェイトごとに変わります。そのため、Outfit のウェイトや拡大率、ベースラインの位置は、すべてのウェイトで個別に設定しています。

| Notofit JP | Outfit のウェイト | Outfit の拡大率 | ベースライン |
| ---------- | ----------------- | --------------- | ------------ |
| 100        | 100               | 1.05倍          | +6           |
| 200        | 130               | 1.05倍          | +5           |
| 300        | 180               | 1.05倍          | +4           |
| 400        | 330               | 1.05倍          | +3           |
| 500        | 450               | 1.05倍          | +2           |
| 600        | 530               | 1.05倍          | +1           |
| 700        | 600               | 1.06倍          | 0            |
| 800        | 690               | 1.06倍          | 0            |
| 900        | 780               | 1.06倍          | 0            |

### 原稿の調整

サイトには、学園祭実行委員会の中でもサイト制作とは別の部署の人が書いた原稿も載せています。  
その原稿には「10:00〜15:00 (14:30受付終了) に開催」のように、半角の括弧や、括弧の前後や和欧間の半角スペースが入っていることがありました。

こうした見た目のためのアキは、本来は原稿ではなく、組版の側で担保するものです。  
和欧間のアキは `text-autospace` が、括弧まわりのアキは Notofit JP の `kern` が面倒を見てくれるので、半角の括弧は全角にし、半角スペースは削除するように、原稿を適宜直しました。

## おわりに

色々混植の調整をしてきましたが、改めて記事を書きながらフォントをじっくり見ていると、もう少し拡大した方が良かったか...？とか位置の微調整がもう少し必要か...？とか気になってきます。

まだいくつか残っている問題もあり、たとえば行頭に来た始め括弧のアキは詰められていません。`kern` は隣り合う文字の間隔を調整するものなので、前に文字のない行頭では意味をなしません。

また今回は和文も詰めましたが、これが Web 上で結局読みやすいのかは、個人的にまだ悩みどころです。やはりベタ組みにしたり、`palt` で詰めた後に全体の字間をもう少し空けたりした方が、読みやすかった可能性もあります。[^jp-kern]

ちなみに、こうした合成 Web フォントの制作ツールを作る兆しも、なきにしもあらずといった感じです。

Notofit JP の使われた、第52回雙峰祭公式 Web サイトは以下から閲覧することができます。  
https://52nd.sohosai.com/

フォント以外にも、沢山のこだわりが詰まっているので、雙峰祭は終わっていますが、ぜひ見ていってください！

jsys・kosen アドカレには今後もまだ寄稿予定なので、お楽しみに！

## 参考文献

- [Webフォント実践ガイド](https://gihyo.jp/book/2025/978-4-297-15056-3)
- [Gen Interface JP](https://github.com/yamatoiizuka/gen-interface-jp)
- [オプティカル？メトリクス？Adobeソフトの文字詰め機能を解説！](https://note.morisawa.co.jp/n/nb96702245df1)
- [日本語組版処理の要件（JLreq）｜W3C](https://www.w3.org/TR/jlreq/?lang=ja)

[^favorite]: ちなみに私が好きなフォントは 霞白藤 / 筑紫アンティークゴシック / Outfit / はるかぜ です

[^coupling]: 誰か推しフォントカップリングの話をしましょう。

[^typesetting]: 以前の雙峰祭の Web サイトでは、文字の種類ごとに `span` で囲んで、フォントやアキを調整していたようです。[筑波大学学園祭 Web サイト構築の舞台裏｜Zenn](https://zenn.dev/inaniwaudon/articles/e4d6d326c4c18b#%E7%B5%84%E7%89%88)

[^jp-kern]: [日本語の本文はベタ組みで良いのか？ メディアサービスのデザインから考えるユーザーの慣れと読みやすさの関係](https://www.unprinted.design/articles/should-japanese-body-text-be-kerned/)

[^webkit]: WebKit に報告されている[不具合](https://bugs.webkit.org/show_bug.cgi?id=327579)と関係があるかも？
