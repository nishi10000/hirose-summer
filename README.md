# 広瀬の夏

2000年8月、宮崎県佐土原町。佐土原駅から石崎浜まで、水彩画の町を歩く31日間の探索ゲームです。

![佐土原駅](preview/ui-1100.png)

**[ブラウザで「広瀬の夏」を遊ぶ](https://nishi10000.github.io/hirose-summer/)**

## GPT-6.3 Astra Worlds

OpenAIのコミュニティ企画「GPT-6.3 Astra Worlds」に「ひろせの夏休み」として応募し、公式ギャラリーに掲載されました（2026年12月25日確認）。

- [公式ギャラリーの作品ページ](https://gpt-6-3-astra-worlds.openai.chatgpt.site/projects/world-9ca4182b97eecca5f240b17e0f93b562487c51c6)
- [応募動画（YouTube Shorts）](https://www.youtube.com/shorts/bCbQ7yHLAiE)

## 遊び方

[単体版HTML](sadowara_natsuyasumi_codex/sadowara_natsuyasumi_standalone.html) をダウンロードし、ブラウザで開いてください。地図も含めてオフラインで遊べます。進行は同じブラウザに保存されます。

町をタップするか、矢印キー・WASDで歩きます。「今日の手紙」を開くと、その日だけの約束を選べます。

右上の「夏の道具」から自転車、旅館、秘密基地へ。カメラで撮った27枚までの写真は、8月31日を終えると絵日記で見返せます。

## 開発

[ゲーム本体とテスト手順](sadowara_natsuyasumi_codex/README.md) · [地図データの出典とライセンス](sadowara_natsuyasumi_codex/metadata/atlas/README.md)

```sh
cd sadowara_natsuyasumi_codex
python3 build_standalone.py
```
