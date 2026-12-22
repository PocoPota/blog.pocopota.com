---
title: "筑波大学学園祭 Web サイト制作裏話 2026"
date: 2026-12-15T21:00:00+09:00
thumbnail: /images/posts/sohosai-web/ogp.png
---

この記事は「jsys･kosen アドカレ 2」の15日目の記事です。

jsys・kosen が活発すぎるが故、アドカレ1, 2, 3 が立っています。
個性あふれるメンバーが色々書いていて面白いので、是非読んでください！

<iframe src="https://adventar.org/calendars/13400/embed" width="100%" height="362" frameborder="0" loading="lazy" style="display: block"></iframe>

---

Wow! みなさん元気でしょうか。PocoPotaです。

筑波大学の学園祭「雙峰祭」は毎年11月頃に実施されています。Web制作全体、特に実装をメインで担当していたので、そのことについて簡単に紹介できたらと思います！

ちなみにデザインの話に関しては、同日公開のりみさんの記事[「筑波大学雙峰祭webのデザインの裏側」](https://limink.ink/ink-pool/sohosai-web)にて紹介されているので、是非読んでください。

https://52nd.sohosai.com

![](/images/posts/sohosai-web/wow-web.png)

## はじめに

私が所属している「筑波大学学園祭実行委員会 情報メディアシステム局」、通称 jsys では、各種Webやシステムの開発、映像制作、生配信の撮影・放送等を行っています。

https://github.com/sohosai

jsys では11月に実施される雙峰祭に向けて、公式情報を掲載する Web サイトを作成し、本祭の1ヶ月ほど前に公開しています。デザインから実装、公開までを一手に担っています。

今年度の Web 制作の大部分をデザイン担当2人、実装担当1人（私）で担っていました。
同じメンツで[そぽたんWeb](https://sopotan.com)も作っており、引き続き今年の公式 Web サイトはめちゃくちゃ気合を入れて作るぞ！！と当初から考えていました。

幸い、やる気も実力も、強いこだわりも[^kodawari]兼ね備えた、最高のデザイナー2人に恵まれ、素晴らしい Web が作れたので、紹介しようと思います。

<figure><img src="/images/posts/sohosai-web/oarai.JPG" alt="デザインの2人と大洗に朝日の写真を撮りに深夜ドライブをしている図（曇りだった）" loading="lazy" /><figcaption>デザインの2人と大洗に朝日の写真を撮りに深夜ドライブをしている図（曇りだった）</figcaption></figure>

## 情報設計

雙峰祭の Web サイトには、企画の紹介やタイムテーブル、会場へのアクセス方法やお知らせなどなど、沢山の情報が掲載されます。この多くの情報にユーザーが分かりやすくアクセスできるように、ページ構成やトップページの情報等を整理しました。
特に改善したのは、ステージページの新設と、委員会企画一覧ページの表示の仕方です。

ステージ企画は雙峰祭の目玉企画の一つですが、昨年度はトップページには掲載がなく、タイムテーブル等も載っていませんでした。もっと周知するために、各ステージの紹介とタイムテーブルをまとめた[ステージページ](https://52nd.sohosai.com/stages)を新設し、トップページにもステージの欄を設けました。実際にステージページは、トップページについでアクセス数が多く、力を入れた甲斐がありました。

<figure><img src="/images/posts/sohosai-web/stages.webp" alt="「ステージ企画」の見出しの下に、3つのステージの写真と紹介文が並び、その下にタイムテーブルが続くステージページ" width="2320" height="2860" loading="lazy" /><figcaption>ステージページ</figcaption></figure>

委員会企画は脱出ゲームやお笑いライブなど、実行委員会が実施する企画です。
昨年度は、委員会紹介ページに、企画一覧が、単に文章だけで紹介されており、企画量が多いこともあり、見づらかったです。
そこで今年は[委員会企画一覧ページ](https://52nd.sohosai.com/committee)を作成し、デザインの人にもお願いし、どんな企画が、いつどこで実施されているのかを画像付きのカードで表示するようにしました。

<figure><img src="/images/posts/sohosai-web/committee.webp" alt="企画ごとに画像、日時、場所、説明をまとめたカードが2列に並ぶ一覧ページ" width="2320" height="2160" loading="lazy" /><figcaption>委員会企画一覧ページ</figcaption></figure>

他にも1ページに長くまとまっており、かつ「ご案内」という抽象的なタイトルの付いていた来場者向けの案内を内容ごとにいくつかのページに分けたり、例年注目度の高い委員会企画である「[お笑い企画](https://52nd.sohosai.com/committee/owarai)」等の特設ページを新設したりしました。

## 技術選定

Astro, SCSS で開発し、Cloudflare Workers にデプロイしています。実装にあたって、まず Astro のテンプレートから自作しました。

先ほど紹介したそぽたんWebでも、同じテンプレートベースで開発しています。実装しながら色々と変えているので、テンプレートと本番環境が同一な訳ではないですが...

https://github.com/sohosai/astro-template26

linter やらは、最初 Biome を使おうとしていましたが、[`.astro` への対応がまだ実験的](https://biomejs.dev/internals/language-support/#html-super-languages-support)なため、結局 ESLint と Prettier に落ち着きました。別ツールで補う手もありますが、ツールごとの責務分けや、同じルールを別々の設定ファイルで揃えるのが大変そうなので見送りました。[^oxlint]

アクセシビリティの規約も作りましたが、制作では細かいところまで手が回らず、あまり活かせなかったのが反省点です。

また開発中に、pre-commit での自動整形に使っていた lefthook のバグも踏んでしまいました。部分的にステージしたファイルをフォーマッタが書き換え、退避していた未ステージの差分を適用できなくなると、`git checkout .` が走り、無関係なファイルの未ステージの変更まで破棄されるというものです。issue で報告し、v2.1.16 で修正されたようです。[^pr]

https://github.com/evilmartians/lefthook/issues/1480

結局 lefthook は上記のバグが発現する自動整形の用途では使わないようにしました。

## デザインと実装

### 組版

今年は、フォントを自作するくらいには組版に気持ちがありました。自作した Notofit JP や、和欧混植、約物の話は別の記事で紹介しているので、そちらを参照ください。

https://blog.pocopota.com/notofit-jp/

フォント以外に特筆すべきチャレンジングな取り組みとして、vertical rhythm を取り入れてみました。本文の行送りを基本単位にして、見出しの行送りや余白をその倍数に揃え、縦方向のリズムを作るというものです。Web ではあまり主流ではないような気がしますが、行や段落の間隔に一貫性が出るので、上から下へスムーズに読み進められるようになります。[^rutter]

今回は `1rlh`（本文の1行分）を基準に `line-height` と `margin` を設計し、見出しや本文をグリッドに載せることにしました。グリッドを重ねて表示するデバッグ機能も作りました。

<figure><img src="/images/posts/sohosai-web/rhythm.webp" alt="同じ文章を調整前と調整後で並べた比較。調整前は見出しと段落の間が詰まっていて、調整後は見出しも段落もグリッドの線に沿って並んでいる" width="1300" height="580" loading="lazy" /><figcaption>見本ページの調整前（左）と調整後（右）。濃い線が 1rlh、薄い線が 0.5rlh の間隔</figcaption></figure>

行送りや余白は原則 `1rlh` の倍数にしていますが、それだけだと余白が広く見えすぎるなど、デザイン上苦しいこともあったため、`0.5rlh` 刻みも許容することにしました。

私が実装した主要なページでは、見出しや本文をこのルールで組むようにしています。カードなどの UI は、デザインを優先し、無理にグリッドに載せることはしませんでした。vertical rhythm の本質はおそらくそこではないので。

なお、揃えることがどこまで読みやすさに良い影響をもたらしているかは、よく分かっていませんね🙃

### ファーストビュー

<figure><video src="/images/posts/sohosai-web/fv-motion.mp4" width="1280" height="720" style="height: auto" autoplay loop muted playsinline controls></video><figcaption>完成したファーストビュー</figcaption></figure>

ファーストビューは写真、ノイズ、斜めの線、流れる「Wow!」、白い帯、ロゴ、ガラス、開催日時を何層も重ねて作っています。ロゴはそのまま重ねるのではなく、[`mix-blend-mode`](https://developer.mozilla.org/ja/docs/Web/CSS/Reference/Properties/mix-blend-mode) の `overlay` と `color-burn` で後ろの写真と混ぜ、写真に焼き込んだような見た目にしています。全体のピンクから水色への色味も、グラデーションを `hard-light` で写真に重ねて出しています。

<figure><img src="/images/posts/sohosai-web/fv-draft.webp" alt="調整中のファーストビュー。ロゴ「Wow!」の文字の中に、後ろの建物やテントの写真が透けて見える" width="1600" height="837" loading="lazy" /><figcaption>調整中のファーストビュー。グラデーションがまだ薄く、写真の色が残っている</figcaption></figure>

#### モーション

ある程度デザインが固まった段階で、ﾂﾖﾂﾖ映像制作erの[MRくん](https://x.com/MR_klis25)にモーション案を映像で作ってもらいました。[^mr] ありがとう！！

<figure><video src="/images/posts/sohosai-web/mr_fv.mp4" width="1280" height="720" style="height: auto" autoplay loop muted playsinline controls></video><figcaption>MR くんが作ってくれたモーション（MR くん提供）</figcaption></figure>

かなり Wow! [^mr-wow] なモーションが出来上がりました。しかし動画のままだとレスポンシブに対応できず、このままでは使えません。この映像をベースに、実装に落とし込む必要があります。気合ですね。例えば、ロゴは10個のパーツに分け[^logo-parts]、動画を1コマずつ分解し、パーツごとの拡大率や位置、タイミングを測り、5%刻みの `@keyframes` に写していき、CSS アニメーションとして実現します。[^css-only]

```scss
// 「W」の動き
@keyframes logo-w-upper {
	5% {
		transform: translate(13%, 90%) scale(0.36, 0.45);
	}

	10% {
		transform: translate(10%, 66%) scale(0.6, 0.66);
	}

	// ...これが 95% まで続く
}
```

背景の「Wow!」やガラスも動かしているので、ファーストビューだけで200個近いアニメーションが付いています。
動画の最初にある白いスパークはパフォーマンスの懸念から諦めました。

#### ブラウザとの格闘

モーションを実装したあとは、ブラウザごとの違いに苦しめられました。
例えば、Chrome では問題ないのに、同じ CSS でも Firefox や iPhone ではロゴが背景とうまくブレンドされず、真っ黒になってしまいました。

<figure><img src="/images/posts/sohosai-web/logo-black.webp" alt="iPhone で表示したファーストビュー。ロゴの「Wow!」と「2026」が真っ黒になっている" width="922" height="730" loading="lazy" /><figcaption>iPhone で真っ黒になったロゴ</figcaption></figure>

こちらは無事に直せたのですが、一番大変だったのが Firefox のパフォーマンス改善です。Firefox だとファーストビューを開いておくだけでありえないくらい重くなり、最悪の場合 PC がフリーズする状態でした。

Chrome や Safari は動く要素だけを別の層に分けて動かしていますが、Firefox は何かが動くたびに、その部分を後ろの写真なども全部まとめて描き直すようです。[^webrender] ファーストビューは全面で「Wow!」が流れているので、ほぼ全体を描き直し続けていたようです。そのため Firefox ではトップページを表示しているだけで、GPU にかなりの負荷がかかっていたようです。[^uso] [^debug]

画面外ではアニメーションを止めたり、SVG を PNG や WebP など描画の軽い形式に変えたり、アニメーションを毎秒30コマに間引いたりと色々試しましたが、それでも改善はみられませんでした。

最終的に、Firefox だけ登場アニメーションが終わったら背景を1枚の WebGL の canvas に差し替えるようにすることで対応しました。止まっている写真やロゴは画像に焼き込んでおき、流れ続ける「Wow!」と漂うガラスだけを、WebGL で毎秒30回描き直しています。

WebGL に辿り着くまで約3週間、PR 5本分も Firefox とにらめっこしていました。ファーストビューのコードは最終的に約3,500行になっています。かなり Wow! ですね...

テストでは、タブを自動で大量に開いてみたり、[stress-ng](https://github.com/ColinIanKing/stress-ng) で PC に負荷をかけてみたり。まさか Web 開発で stress-ng を使うなんて、思ってもいませんでしたね。

<figure><video src="/images/posts/sohosai-web/firefox-tabs.mp4" width="960" height="540" style="height: auto" autoplay loop muted playsinline controls></video><figcaption>タブが自動で大量に開かれていくおもしろ映像（2倍速）</figcaption></figure>

### 印刷

私の知っている限りこのギミックに気づいた人はいなさそうでしたが、隠し要素として、Web ページを印刷しようとするとそぽたんが現れます。[^sopotan]

<figure><img src="/images/posts/sohosai-web/print-pages.webp" alt="トップページを印刷した4ページ分。ページごとに、紙の上や下、左の縁からそぽたんが顔を出している" width="1744" height="600" loading="lazy" /><figcaption>トップページを印刷したところ</figcaption></figure>

そぽたんは、印刷するときのみ適用される CSS（`@media print`）を用いて表示しています。ページごとに異なる場所に隠れるようになっています。[^print-chromium]

印刷にギミックを仕込むなら、肝心のページがちゃんと刷れないと話になりません。印刷用の CSS を書く前だと、ファーストビューは背景が抜けて、こんな状態で刷られてしまいます。

<figure><img src="/images/posts/sohosai-web/print-before-after.webp" alt="ファーストビューを印刷した結果の比較。左の調整前は写真や帯の背景が消えて白い隙間だらけになり、ロゴも消えている。右の調整後は画面と同じ見た目で刷れている" width="1300" height="900" loading="lazy" /><figcaption>印刷用の CSS を書く前（左）と後（右）</figcaption></figure>

`@media print` では、横に流れるカードを折り返して並べるなど、レイアウトを紙に合わせて組み直したり、アニメーションを止めて完成した状態で刷ったりしています。また、ブレンドモードは PDF にすると再現されないことがあるので、ファーストビューは印刷のときだけ、あらかじめ合成しておいた画像に差し替えています。

初めて印刷用の CSS を書きましたね。レスポンシブ EXTRA かな。

### 404ページ

404ページには、おみくじが引ける「雙峰神社」があります。1年生がコンセプトから考え、デザインと実装をしてくれました！

<figure><img src="/images/posts/sohosai-web/sohojinja.webp" alt="雙峰神社。ガラスでできた神社と参道があり、参道の中央に「おみくじを引く」ボタンがある" width="1000" height="920" loading="lazy" /><figcaption>404ページの下にある雙峰神社</figcaption></figure>

おみくじの結果共有周りだけ、ちょっと手伝いました。

おみくじの結果は `/sohojinja/3308` のような結果ごとの URL で共有でき、そのリンクには結果ごとに違う OGP 画像が表示されます。

<figure><img src="/images/posts/sohosai-web/omikuji-ogp.webp" alt="おみくじの結果の OGP 画像4枚。水色の背景に、Wow!吉、そぽ吉、大吉、大凶の運勢と、恋愛・仕事・単位の文言が書かれている" width="1616" height="856" loading="lazy" /><figcaption>結果ごとの OGP 画像</figcaption></figure>

運勢は6種類あり、恋愛・仕事・単位の文言もそれぞれ候補から選ぶので、結果の組み合わせは約9,000通りになります。すべてをビルド時に画像にしておくのは現実的ではないので、OGP 画像は Cloudflare Workers で動的生成しています。

画像は [satori](https://github.com/vercel/satori) で組み立て、[resvg](https://github.com/linebender/resvg) で PNG にしています。フォントは、Google Fonts から画像に描く文字だけにサブセット化したものを取ってくることで容量を抑えています。改行は [BudouX](https://github.com/google/budoux) で文節ごとに区切っています。

公開後に Twitter を見ていると👀、色んな人がおみくじを引いていました。いい話ですね。そぽたんと一緒に幸運を祈っています。

### レスポンシブ

ファーストビューはこれだけ要素を重ねていますが、かなり小さい画面から極端に横長の画面まで崩れずに表示できるようにしています。

<figure><img src="/images/posts/sohosai-web/fv-responsive-phones.webp" alt="縦長から正方形までの5つの画面で表示したファーストビュー。幅240pxの細い画面でも、ロゴと開催日時が収まっている" width="2518" height="800" loading="lazy" /><figcaption>左から 240×500、280×653、390×844、600×600、820×1180 の画面で表示したところ</figcaption></figure>

<figure><img src="/images/posts/sohosai-web/fv-responsive-wide.webp" alt="横長の3つの画面で表示したファーストビュー。高さ360pxの極端に横長の画面でも、ロゴと開催日時が収まっている" width="2398" height="1156" loading="lazy" /><figcaption>上段は左から 1280×800、2560×1080、下段は 1600×360 の画面で表示したところ</figcaption></figure>

<figure><img src="/images/posts/sohosai-web/fv-responsive-min.webp" alt="ごく小さい画面2つで表示したファーストビュー。縦長の160×320でも、横長の400×200でも、ロゴと開催日時が収まっている" width="1516" height="600" loading="lazy" /><figcaption>縦長の 160×320（左）と、横長の 400×200（右）の画面で表示したところ</figcaption></figure>

ロゴと開催日時を縦に積むか横に並べるかは、画面の幅と縦横の比で決めています。縦に短い画面ではロゴを小さくして開催日時まで最初の画面に収め、横長すぎる画面ではロゴを中央に寄せるなど、画面の形ごとに細かく調整しています。大きさは `clamp()` や `min()` を使って、画面に合わせて連続的に変えています。

ちなみに、ちょうど開発中に、Apple から折りたたみの iPhone Duo が発表されました。ファーストビューは画面幅と縦横比でレイアウトしているので、iPhone Duo にも対応しているハズですね！！

<figure><img src="/images/posts/sohosai-web/iphone-duo-poses.webp" alt="6通りの形にした iPhone Duo。閉じた状態、開いた状態、半分折った状態のそれぞれを縦向きと横向きで持ち、メールアプリの表示が画面の形に合わせて変わっている" width="1920" height="1080" loading="lazy" /><figcaption>iPhone Duo のいろいろな形（画像：<a href="https://developer.apple.com/jp/videos/play/tech-talks/111461/">Prepare your app for iPhone Duo</a> より）</figcaption></figure>

## おわりに

今年は気合を入れた Web を目指していましたが、とても Wow! でかなり満足する仕上がりになりました！！
どの Web にも負けていない自信があります！！感動できる！！！

デザイン作業会にもずっと顔を出し、各種デザインやモーション含めてかなり綿密にすり合わせができたことも良かったと思います。

コミット履歴を漁ってみると、コミットの36%が深夜0〜5時台で、一番多いのは深夜3時台だったようです。かなりインド人といった生活を送っていたようです👳[^indian]

<figure><img src="/images/posts/sohosai-web/commit-hours.webp" alt="時間帯ごとのコミット数のヒストグラム。668件のうち36%が0〜5時台で、深夜3時台が61件と最も多く、朝6時台は0件" width="1440" height="880" loading="lazy" /><figcaption>私のコミット668件の時間帯</figcaption></figure>

最後になりますが、デザインの2人をはじめ、Web 制作に関わってくれた皆さま、大変ありがとうございました！来年もこれを超える Web サイトを期待しています！

Web を見ていただいた方にも Wow! を感じてもらえて、見やすい Web になっていれば幸いです。

ではまた👋

[^kodawari]: どれだけ~~実装が苦しむような~~非常に作りがいのある、楽しいデザインを作ってくれたことか...

[^oxlint]: Oxlint も気になっていますが、こちらもまだ `.astro` の HTML 部分の lint には対応していません。

[^pr]: 余裕があれば修正 PR も出したかった

[^rutter]: [ウェブタイポグラフィ ─美しく効果的でレスポンシブな欧文タイポグラフィの設計](https://wgn-obs.shop-pro.jp/?pid=152092905)

[^logo-parts]: 「W」「o」「w」、「!」の棒と点、「2026」の4文字、「筑波大学 雙峰祭」の10個

[^css-only]: GSAP などのアニメーションライブラリもありますが、動画の動きを写すだけなら CSS で実現できたので使っていません。

[^webrender]: [Firefox の描画エンジン WebRender のソースコード](https://github.com/mozilla-firefox/firefox/blob/main/gfx/wr/webrender/src/picture.rs)のコメントより

[^uso]: あまり詳しくは調べていないので嘘だったらごめんなさい

[^debug]: 動作チェックしてもらった際にPCをフリーズさせちゃった人たち、ごめんなさい（謝罪2）

[^mr-wow]: 映像としても実装を考えたとしても

[^mr]: MRくんにモーションを依頼した時点で、大変な実装になることは目に見えていた...

[^print-chromium]: ページごとに位置を変えられるのは Chromium 系のブラウザだけです。ほかのブラウザでは、全ページ同じ位置に1体だけ出します。

[^sopotan]: かくれんぼはそぽたんの勝ち

[^indian]: 国際的なシステム開発には、アメリカとインドの時差を利用し、片方が夜の間はもう片方が作業を引き継いで、24時間体制の開発に挑む手法（[Follow-the-sun](https://en.wikipedia.org/wiki/Follow-the-sun)）があります。
