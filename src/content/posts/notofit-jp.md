---
title: "Outfit と Noto Sans JP の混植フォントを作った話"
date: 2026-11-23T12:00:00+09:00
---

直近で実装を担当した筑波大学学園祭「雙峰祭」の公式 Web サイトでは、Outfit と Noto Sans JP[^favorite]を用いました〜

今回のプロジェクトでは和欧混植を行い、和文フォントとして Noto Sans JP を、欧文フォントとして Outfit を用いることにしました。[^coupling]

![Noto Sans JP と Outfit のサンプル](/images/posts/notofit-jp/fonts.png)

和欧混植の基本と、CSS での調整方法は、シリーズ「[Webにおけるフォント](/series/web-font/)」の記事にまとめています。

## CSS だけで文字組みしようとした時の課題

（シリーズの記事と同じ順序で、各項目の「できないこと」を書く）

- 大きさと位置
  - ベースラインの調整
    - @font-face では欧文だけ上げられず、要素で囲む必要がある（/web-wao-konshoku-size/ の「上下の位置」）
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
- [Gen Interface JP](https://github.com/yamatoiizuka/gen-interface-jp)
- [オプティカル？メトリクス？Adobeソフトの文字詰め機能を解説！](https://note.morisawa.co.jp/n/nb96702245df1)
- [日本語組版処理の要件（JLreq）｜W3C](https://www.w3.org/TR/jlreq/?lang=ja)

[^favorite]: ちなみに私が好きなフォントは 霞白藤 / 筑紫アンティークゴシック / Outfit / はるかぜ です

[^coupling]: 誰か推しフォントカップリングの話をしましょう。Outfit と Noto Sans JP もなかなか似合ってます
