# 『石狩川』の画像

## 世界のサケ料理

料理には [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Salmon_dishes) の実写写真を使用しています。各写真について、作者、元の画像ページ、ライセンスとそのリンクを [credits.json](public/dishes/credits.json) に記録しています。画像のキーは JPEG のファイル名から拡張子を除いた数字です。写真はゲーム内の「Items」→「出典」からも確認できます。

[料理のリスト](src/dishes.js) の座標で楕円または多角形に切り抜き、縮小して表示します。切り抜きには元画像と同じ個別のライセンスが適用されます。国と地域は料理のスタイルや提供例を示し、旗には [Flagpedia](https://flagpedia.net/) の画像を使っています。

## タイトル・読み込み中・ホーム

[横画面](src/asahibashi-wide.webp)と[縦画面](src/asahibashi-tall.webp)の背景は、ゲームの旭橋と河岸、秋サケと銀毛の3Dモデルを使って描画しました。5匹の体の動きには本編と同じ [泳ぎの処理](src/body-motion.js) を使い、[水面のシェーダー](scripts/title/water.frag) で屈折や映り込みを合成しています。手前の魚を見やすくするため、橋とサケを別々の距離で撮影しています。

映像は80フレームで一周4.8秒です。映像の読み込み中や動きを抑える設定では、先頭フレームの静止画（[横](src/ishikari-still-wide.webp)・[縦](src/ishikari-still-tall.webp)）を表示します。タイトルやボタンはゲーム側の表示です。

### 再書き出し

通常のビルドには書き出し済みのWebPを使います。再作成には開発用の Playwright、WebGL 2 対応の Chromium、libwebp_anim 対応の FFmpeg が必要です。別にインストールしたものを使う場合、環境変数 `PLAYWRIGHT_MODULE` に Playwright の index.mjs の絶対パス、`CHROME_PATH` と `FFMPEG` に各実行ファイルのパスを指定できます。

- `node scripts/render-title.mjs 0` で横と縦の最初のフレームを `previews/title/` に書き出します。0〜79の任意のフレームを指定できます。
- `node scripts/render-title.mjs` で全フレームを描画し、`src/` の映像2本と静止画2枚を更新します。

## クリスマスの食卓

ゲーム内で[食卓](src/dinner/table.webp)と[皿](src/dinner/plate.webp)に、今回拾った料理の写真を重ねています。各写真の出典とライセンスは料理図鑑と共通です。皿の内側に合わせて写真の中央付近を円形に切り抜き、暖色に調整しています。

中央の[大皿と付け合わせ](src/dinner/platter.webp)は ImageGen で生成しました。皿の上のサケは完走時にプレイヤーの3Dモデルを描画しています。

[人物カット](src/dinner/faces.mp4)は Suno Visuals の Kling 4.5 で生成した架空の子どもたちです。元の音声を取り除き、動画を再生できない場合には[同じ場面の静止画](src/dinner/smiles.webp)を使います。「いただきます！」は speech.cpp と [Irodori-TTS v4.1 Small MF](https://huggingface.co/Aratako/Irodori-TTS-v4.1-Small-MF) で参照音声なしに3声を合成し、タイミングと音高を調整しました。

[セリフと環境音](src/dinner/feast.mp3)および[配膳音](src/dinner/setting.wav)には Lumina SFX の素材と合成音を使用しました。録音はすべて CC0 1.0 です。

| 素材 | 録音 |
| --- | --- |
| campfire-crackle-loop | [wwstudioswastaken](https://freesound.org/people/wwstudioswastaken/sounds/624425/)・[Sadiquecat](https://freesound.org/people/Sadiquecat/sounds/707262/) |
| ceramic-mug-set-down | [Jamitch2](https://freesound.org/people/Jamitch2/sounds/344704/) |
| porcelain-lid-skitter | [BillyPalmer](https://freesound.org/people/BillyPalmer/sounds/434999/) |
| utensil-lifted-from-a-stack | [domrodrig](https://freesound.org/people/domrodrig/sounds/119103/)・[BillyPalmer](https://freesound.org/people/BillyPalmer/sounds/434999/) |

### 内蔵 ImageGen の生成プロンプト

サケの大皿

> Photorealistic food photography asset, isolated cutout with true transparent alpha outside ONE porcelain platter, for a top-down Christmas dinner game. Strict orthographic overhead view straight down. Perfectly horizontal, wide landscape composition with the full outline seen, only a very small clear margin all around. A very long OVAL white ivory porcelain serving platter, width about 2.35 times its height with subtle fluted rim and two delicate metallic gold pinstripes. This is the gorgeous central platter prepared to receive a whole fish later. DO NOT show any fish, no meat, no main course yet. A lush bed of glossy green frilly salad leaves and dill beneath a wide open empty center. Arrange clusters of translucent thin yellow lemon rounds, small bright red cherry tomatoes and small rosemary sprigs among the leaves, ONLY against the upper and lower long inner edges of the platter. Keep the long horizontal corridor through the center clear, since a long 3D salmon will be placed over it. Candlelit warm natural highlights from upper left, elegant realistic ivory and gold earthenware with subtle natural reflections. Entire outside the dish transparent, no surface or cloth, no cutlery, no words, no decoration outside the rim, no cast shadow outside the plate. Extra wide aspect ratio 2:1.

食卓

> Photorealistic high-end Japanese Christmas food commercial still, landscape 16:9, full bleed, filmed on location. Camera looking straight vertically DOWN onto an empty beautiful warm dark brown walnut dining table. A broad soft ruby red washed linen runner with a subtle fine weave and natural folds crosses diagonally from lower left to upper right, with wood visible both sides. The whole center 75 percent MUST remain clear, unadorned, flat and EMPTY for the game to set plates on it later. Restrict all props to the extreme perimeter, partially cut off by frame edges. A lit ivory pillar candle on a little brass saucer, spruce fir sprigs, tiny warm glowing string lights and a few red berries in one corner. In the opposite corner glinting silver fork and butter knife on a folded cream linen napkin with narrow festive red stripes. A small partial drinking glass at edge, and one tiny gold bauble. Asymmetric, intimate Scandinavian Christmas evening in Hokkaido. Beautiful warm directional candlelight from the upper left, amber specular highlights, deep soft shadows toward bottom right, fine film grain, realistic tactile wood, restrained cinematic color grading and softly out of focus foreground strands of tiny golden lights. This is a photograph, never an illustration or frame border. No plates, no food, no people, no hands, no graphics, no text or lettering.

皿

> Square single transparent cutout photo of one empty white ivory fine glazed porcelain dinner plate shot vertically straight down, absolutely circular centered like a compass circle, completely visible, filling the square with a slim transparent margin. Extremely realistic Japanese Christmas tableware, subtle fluted relief on a narrow raised rim with a very fine double brushed metallic champagne gold pinstripe near edge, creamy off-white smooth mirror glaze on the wide flat interior, premium but simple. Delicate warm candlelight from upper left and natural reflections, slight darker shading on lower-right rim, realistic glossy porcelain. Isolated plate only. No cast shadow outside plate, no background, no people, no decoration, no cutlery, no table, no food, no writing. Transparent background.

## 旧タイトル背景（現在は未使用）

背景の2点は内蔵の ImageGen で生成しました。横画面の画像を参照して、スマホ用に構図を縦に作り直しています。文字とボタンはゲーム側で重ねています。

### [横画面用の画像](src/ishikari.png)

```text
Produce a single 16:9 landscape, full bleed cinematic photoreal sports wildlife photograph for the title art of an original Japanese salmon racing game, no type at all. Captured from water level camera very close to the surface, a magnificent wild Japanese autumn chum salmon LEAPS toward upper right across an upstream rapid, fresh droplets and crystal spray suspended, exquisitely detailed iridescent silver scales with muted burgundy / olive spawning bars and a dark back, intact wild fish with the full forked tail in view and one sharp eye, real anatomy, no unnatural grinning. Its dynamic curving jumping body and head are framed entirely in right-center, occupying x=49–86% of frame, y=18–67%. Foam and deep clear turquoise rapids at its tail. On the upper Ishikari river, Daisetsuzan Hokkaido in early September, lush green forest and tall basalt gorge walls fading into background mist. Warm shafts of very early morning sunlight through the autumn trees at upper right rim-light its fins and droplets. Luminous sunlit jewel-green water with choppy wavelets and foam and realistic fine detail, very deep evergreen & dark blue in the shadows. LEFT 40% of frame is calm shadowed out-of-focus forest cliff and river, for future menu text. No people, no buildings, no graphics, no letters, no overlay. High end authentic Japanese nature magazine cover photograph with filmic contrast, not illustration.
```

### [縦画面用の画像](src/ishikari-portrait.png)

```text
Use the reference image as art direction for the portrait phone edition of this game's menu. Recompose it into a true vertical 9:16 photograph, no text. Keep exactly one anatomically correct fully visible Japanese adult chum salmon leaping diagonally up to the right from the white spray of a teal Ishikari river in Hokkaido. Make the whole salmon fit inside the middle-upper part of the portrait frame, entire tail to nose visible with comfortable margin: tail x=18% y=51%, nose x=82% y=21%, with realistic silver scales, burgundy spawning bars, crisp water beads and fins, strong magnificent sense of action. Forest gorge and morning sunbeams and mist above, fresh churning water under it. Keep lower 40 percent of image a richly shadowed dark deep teal rolling water foreground for menu type I will add later. No writing, no human, no logos, no other animals; premium cinematic photoreal wildlife photography, beautiful natural colors.
```
