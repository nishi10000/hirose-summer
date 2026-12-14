# 佐土原の地図データ

道路、鉄道、水域、土地被覆の出典は [OpenFreeMap](https://openfreemap.org/) / © [OpenMapTiles](https://openmaptiles.org/) / © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) です。地図データおよびそれを抽出・加工した terrain は [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) に基づき提供します。

配信元は https://tiles.openfreemap.org/planet/20261122_124456_pt/14/{x}/{y}.pbf です。x は 14174〜14176、y は 6651〜6653 の9枚を使用しています。build_map.py で必要な形状を抽出し、Web メルカトル図法のタイル座標を左上基準で連結します。背景の色と線幅はゲーム側で指定します。

pinPoints は同梱の locations.json と locations_additions.json にある撮影地点から計算します。番号は build_map.py の ids に対応します。正門は学校正面の撮影地点、いちこ食堂は近くの道を使用しています。石崎浜の砂浜は撮影座標がないため砂利道と同緯度の海岸線付近に仮置きしています。2000年時点の道路を復元したものではありません。
