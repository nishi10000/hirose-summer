> 旧商店の砂利の前庭は廃止。再追加せず、ラムネはコープ佐土原に配置。

# ぼくのなつやすみ 2000（佐土原町・広瀬地区）— Codex 引き継ぎ資料

## 1. プロジェクト概要・世界観ルール（必読）
- **舞台・時代**: **2000年（平成12年）8月・宮崎県宮崎郡佐土原町 広瀬地区**（広瀬小学校学区中心、JR日豊本線 佐土原駅スタート）。
- **ゲーム形式**: スマホ・PC両対応のHTML5 Canvas探索ゲーム（タップ移動／キーボード `WASD`・矢印キー／`Space`/`C`/`J` エモート）。
- **絶対に守るべき制約（ユーザー合意事項）**:
  1. **無根拠なAI背景は禁止**: 背景は必ず実在のストリートビュー／現地写真（2011〜2013年中心、または実写）を1対1構図で水彩画化すること。
  2. **時代考証（2000年8月）**: 2006年の宮崎市合併前のため、町立表記は「佐土原町立」。冬枯れ・春の写真も2000年8月の濃い夏草・入道雲に変換し、現代の駐車車両やGoogle透かしは消す。
  3. **廃止・除外済みスポット**:
     - `原口保育園` — 除外（不要）
     - `広瀬神社（正月本殿 / 校庭フェンス側）` — 廃止。ユーザー曰く「広瀬神社はもっとさびしい感じ」。将来、ひっそりした鳥居・参道の実写が揃ったら差し込む。
     - `石崎川沿いの錆びた倉庫（13番）` — 廃止（記憶にないため）。川釣りミニゲームは現在 `ooida`（大炊田の用水路）に配置済み。
     - `53_main_street_shop_2012.jpg` — 除外指示あり。

---

## 2. ディレクトリ構成（同梱ファイル）
```text
.
├── CODEX_HANDOFF.md                      # 本ドキュメント
├── sadowara_natsuyasumi_src.html         # 編集用ソース（約3,100行・相対パス参照・Base64なし）
├── sadowara_natsuyasumi_standalone.html  # そのままブラウザで開ける単体完結版（全25アセット埋込済）
├── build_standalone.py                   # src + assets/ → standalone.html ビルドスクリプト
├── assets/
│   ├── backgrounds/                      # 水彩化済み背景 全23枚（1024x576 JPEG）
│   └── sprites/
│       ├── boku_sprite.png               # 主人公「ボク」歩行4コマ（透過PNG）
│       └── boku_actions.png              # 主人公「ボク」アクション4コマ（idle/swing/joy/crouch 透過PNG）
└── metadata/
    ├── locations.json                    # Museロケハン50枚の緯度経度・撮影年・方角メタデータ
    └── locations_additions.json          # 追加分（明林堂・おもちゃのさいとう・いちこ食堂等）
```

### ローカル開発・ビルド手順
- **開発プレビュー**: `python3 -m http.server 8000` → `http://localhost:8000/sadowara_natsuyasumi_src.html`
- **単体HTMLビルド**: `python3 build_standalone.py`（`sadowara_natsuyasumi_standalone.html` を再生成）

---

## 3. 実装済みシステム（`sadowara_natsuyasumi_src.html`）
- **座標系**: 論理解像度 `1280×720`（16:9）、正規化座標 `x, y ∈ [0, 1]`。画面幅に応じて横パンするレスポンシブカメラ（`cam`）。
- **歩行領域制御**: 各ロケーションの `walkBand`（遠近台形ポリゴン配列）＋ `obstacles` を `clampToWalkable(loc, x, y)` で厳密拘束し、空・水・壁・車の上を歩けない仕様。
- **主人公スプライト（承認済み）**:
  - `boku_sprite.png`: 4コマ歩行サイクル（足元ベースライン揃え済み）
  - `boku_actions.png`: `idle` / `swing`（虫網振り） / `joy`（喜び） / `crouch`（しゃがみ）
  - 足元の土埃パーティクル、喜びキラキラ、虫捕り・アイテム入手・地面調査時の自動モーション、ボク本体タップ＆`Space`/`C`/`J`でのエモート対応。
- **時間帯・環境演出**: 8月1日〜31日（2000-08-01は火曜）、朝・昼・夕・夜のカラーグレーディング、夕〜夜のホタル、Web Audio API によるプロシージャル音響（セミ・波・川・効果音、ミュート切替付き）。
- **ミニゲーム・UI**:
  - 虫捕り（14種の宮崎の夏の虫、サイズ・レア度記録）
  - 虫相撲（団地広場のケンタと対戦）
  - 川釣り（大炊田の用水路、7種の魚＋空き缶）
  - ラジオ体操（広瀬小校庭・朝限定スタンプ）
  - 地図ファストトラベル（全23地点）、虫図鑑、絵日記、持ち物（記念アイテム13種）、`localStorage` 自動セーブ（`try/catch` 保護済み）。

---

## 4. 収録済み23スポット一覧
| ID | 表示名 | 背景ファイル | 主なイベント／接続先 |
|---|---|---|---|
| `station` | JR日豊本線 佐土原駅 | `station.jpg` | 駅員・自販機・イラストマップ → `danchi`, `meirindo`, `school`, `hume` |
| `meirindo` | 明林堂書店 佐土原店 | `meirindo.jpg` | 夏休みマンガ購入・涼み立ち読み → `danchi`, `station` |
| `hume` | ヒューム管工場の脇の道 | `hume.jpg` | 工場ヤード覗き・線路脇の草むら → `station`, `pipes`, `school`, `ooida` |
| `pipes` | コンクリート管の置き場 | `pipes.jpg` | 土管の秘密基地探検・レア虫 → `hume`, `ooida` |
| `danchi` | 松小路・県営団地と階段 | `danchi.jpg` | ケンタと虫相撲 → `station`, `jidokan`, `grass_hill`, `school` |
| `jidokan` | 旭町児童館（学童） | `jidokan.jpg` | 学童で涼む・掲示板 → `danchi`, `grass_hill` |
| `grass_hill` | 松小路・草の丘とカーブ道 | `grass_hill.jpg` | 丘から町を見渡す → `danchi`, `jidokan`, `hisamine` |
| `hisamine` | 久峰総合公園 入口 | `hisamine.jpg` | クヌギ林で虫探し → `grass_hill`, `hisamine_slope`, `school` |
| `hisamine_slope` | 久峰総合公園 芝生の斜面 | `hisamine_slope.jpg` | 段ボール草すべり・クヌギ林 → `hisamine`, `bamboo` |
| `bamboo` | 久峰・竹林の小道 | `bamboo.jpg` | 草笛づくり・ミヤマクワガタ → `hisamine_slope`, `hisamine` |
| `school` | 佐土原町立 広瀬小学校 | `school.jpg` | ラジオ体操 → `danchi`, `hisamine`, `school_gate`, `pool`, `ooida`, `coop` |
| `school_gate` | 広瀬小学校 正門 | `school_gate.jpg` | ワシントンヤシと花壇 → `school`, `saito_toy` |
| `pool` | 広瀬小学校 プールと門 | `pool.jpg` | 夏休み開放プール → `school`, `kindergarten` |
| `kindergarten` | ひろせ幼稚園 門と園庭 | `kindergarten.jpg` | 園庭をのぞく → `pool`, `postoffice` |
| `postoffice` | 広瀬郵便局と裏山 | `postoffice.jpg` | 赤いポストで暑中見舞い → `kindergarten`, `saito_toy`, `kujirakan` |
| `kujirakan` | 佐土原総合文化センター（くじら館） | `kujirakan.jpg` | 涼しい図書館で自由研究 → `postoffice`, `danchi` |
| `saito_toy` | おもちゃのさいとう | `saito_toy.jpg` | 100円ガチャガチャ・店内ショーケース → `school_gate`, `postoffice` |
| `ichiko` | いちこ食堂の通り | `ichiko.jpg` | いちごかき氷 → `ooida`, `hume` |
| `ooida` | 大炊田地区 畑と住宅の道 | `ooida.jpg` | 用水路で川釣り・民家 → `hume`, `ichiko`, `school`, `vacant_lot`, `beach` |
| `coop` | コープ佐土原・シーサイド通り | `coop.jpg` | ビー玉ラムネ・ソーダアイス（当たり棒） → `school`, `vacant_lot`, `beach` |
| `vacant_lot` | 石崎川ちかくの空き地 | `vacant_lot.jpg` | バッタ＆小銭探し → `ooida`, `coop`, `beach` |
| `beach` | 石崎浜へ抜ける砂利道・松林 | `beach.jpg` | 砂利道の宝さがし → `beach_shore`, `vacant_lot`, `coop` |
| `beach_shore` | 石崎浜・日向灘の砂浜 | `beach_shore.jpg` | ウミガメ監視員・桜貝＆シーグラス・スナガニ → `beach` |

---

## 5. 背景の画風統一レシピ（追加スポット水彩化用）
今後、さびしい雰囲気の広瀬神社や石崎川などを追加する際は、必ず実写を画像参照に渡して以下のトーンで変換する：
- **スタイル**: `nostalgic hand-painted Japanese summer watercolor and gouache game background with soft warm sepia ink linework, in the classic art style of Boku no Natsuyasumi`
- **構図**: `Preserve the exact 1-to-1 composition, perspective, buildings, utility poles, and road`
- **季節・時代**: `August 2000 midsummer in Miyazaki, lush vibrant deep summer green grass and trees, brilliant summer blue sky with towering white cumulonimbus clouds, warm afternoon sunlight with soft cool shadows`
- **クリーンアップ**: `Completely remove all parked modern cars and Google Street View watermarks or overlays. Keep the bottom third road/ground open and clear for a game character to walk on, with no people or characters.`

---

## 6. Codex への推奨ネクストアクション
1. **コード分割（任意）**: `sadowara_natsuyasumi_src.html` を Vite/ES Modules 構成（`data/locations.js`, `engine/walkable.js`, `audio/sfx.js`, `ui/modals.js` 等）にリファクタリングしつつ、`build_standalone.py` 相当の単体出力を維持。
2. **地図UIの地理配置化（実装済み）**: 実地図と23地点のピンを初期表示し、写真一覧に切り替え可能。詳細は README.md を参照。
3. **さびしい雰囲気の広瀬神社＆石崎川の追加**: ユーザーから納得のいく実写が届いたら、`assets/backgrounds/` に追加し `LOCATIONS` へ接続。
4. **夏休みストーリー＆NPC強化**: 31日間のイベントカレンダー（お盆、花火大会、8月31日のエンディング絵日記まとめ）、時間帯別BGM（Web Audio ギター／ピアノのアルペジオ）、NPC立ち絵スプライトの追加。
5. **歩行領域（`walkBand`）のビジュアルデバッグモード**: `?debug=1` クエリで全23シーンの `walkBand` ポリゴンと当たり判定をオーバーレイ表示できる開発者モードの追加。
