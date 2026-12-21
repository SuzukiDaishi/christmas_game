# 『石狩川』の画像

## 世界のサケ料理

料理には [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Salmon_dishes) の実写写真を使用しています。各写真について、作者、元の画像ページ、ライセンスとそのリンクを [credits.json](public/dishes/credits.json) に記録しています。画像のキーは JPEG のファイル名から拡張子を除いた数字です。写真はゲーム内の「Items」→「出典」からも確認できます。

[料理のリスト](src/dishes.js) の座標で楕円または多角形に切り抜き、縮小して表示します。切り抜きには元画像と同じ個別のライセンスが適用されます。国と地域は料理のスタイルや提供例を示し、旗には [Flagpedia](https://flagpedia.net/) の画像を使っています。

## タイトルとホーム

背景の2点は内蔵の ImageGen で生成しました。横画面の画像を参照して、スマホ用に構図を縦に作り直しています。文字とボタンはゲーム側で重ねています。

### [横画面用の画像](src/ishikari.png)

```text
Produce a single 16:9 landscape, full bleed cinematic photoreal sports wildlife photograph for the title art of an original Japanese salmon racing game, no type at all. Captured from water level camera very close to the surface, a magnificent wild Japanese autumn chum salmon LEAPS toward upper right across an upstream rapid, fresh droplets and crystal spray suspended, exquisitely detailed iridescent silver scales with muted burgundy / olive spawning bars and a dark back, intact wild fish with the full forked tail in view and one sharp eye, real anatomy, no unnatural grinning. Its dynamic curving jumping body and head are framed entirely in right-center, occupying x=49–86% of frame, y=18–67%. Foam and deep clear turquoise rapids at its tail. On the upper Ishikari river, Daisetsuzan Hokkaido in early September, lush green forest and tall basalt gorge walls fading into background mist. Warm shafts of very early morning sunlight through the autumn trees at upper right rim-light its fins and droplets. Luminous sunlit jewel-green water with choppy wavelets and foam and realistic fine detail, very deep evergreen & dark blue in the shadows. LEFT 40% of frame is calm shadowed out-of-focus forest cliff and river, for future menu text. No people, no buildings, no graphics, no letters, no overlay. High end authentic Japanese nature magazine cover photograph with filmic contrast, not illustration.
```

### [縦画面用の画像](src/ishikari-portrait.png)

```text
Use the reference image as art direction for the portrait phone edition of this game's menu. Recompose it into a true vertical 9:16 photograph, no text. Keep exactly one anatomically correct fully visible Japanese adult chum salmon leaping diagonally up to the right from the white spray of a teal Ishikari river in Hokkaido. Make the whole salmon fit inside the middle-upper part of the portrait frame, entire tail to nose visible with comfortable margin: tail x=18% y=51%, nose x=82% y=21%, with realistic silver scales, burgundy spawning bars, crisp water beads and fins, strong magnificent sense of action. Forest gorge and morning sunbeams and mist above, fresh churning water under it. Keep lower 40 percent of image a richly shadowed dark deep teal rolling water foreground for menu type I will add later. No writing, no human, no logos, no other animals; premium cinematic photoreal wildlife photography, beautiful natural colors.
```
