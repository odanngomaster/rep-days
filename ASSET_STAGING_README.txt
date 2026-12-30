REP DAYS | Pixel Asset Staging Pack

このフォルダには、REP DAYSで使用する仮画像素材をまとめています。Ver.1.2-devではエリア背景4点をエリア選択・冒険画面へ接続しました。

追加した仮素材（すべてこのプロジェクト用に手作業で作成）
- assets/areas/forest.svg : 森エリア背景の仮素材
- assets/areas/desert.svg : 砂漠エリア背景の仮素材
- assets/areas/snowfield.svg : 雪原エリア背景の仮素材
- assets/areas/volcano.svg : 火山エリア背景の仮素材
- assets/companions/companion-1.svg ～ companion-4.svg : 仲間4人の仮ポートレート
- assets/ui/heart.svg, coin.svg, potion.svg, chest.svg : UI仮アイコン

既存素材
- assets/hero.svg, assets/dungeon.svg, assets/slime.svg, assets/goblin.svg,
  assets/dark-knight.svg, assets/orc.svg, assets/boss.svg
- assets/enemies/ 以下の既存PNG画像

外部素材の候補（まだダウンロード・組み込みしていません）
1. Tiny Creatures by Clint Bellanger
   https://clintbellanger.itch.io/tiny-creatures
   CC0 1.0 Universal。16x16のモンスター・動物スプライト180点。
   Kenney Tiny系と互換。敵画像の追加候補として確認済み。
   配布ページ上でCC0と利用条件を確認。

ライセンス確認メモ
- Tiny Creaturesは配布元の説明でCC0 1.0 Universalと明記。
- 実際にZIPを取得して中身・同梱ライセンスファイルを確認した後に採用する。
- 外部素材は、個別の利用条件とクレジット要否を確認してから統合する。

次に必要な作業
1. Tiny CreaturesのZIPを取得して、既存の敵画像と比較する。
2. スライム／ゴブリン／オーク等に合う候補を選び、画像を個別に切り出す。
3. 外部素材を導入する場合は、既存画像との見た目・ライセンスを確認する。
4. UI仮アイコンの採用箇所を決めて接続する。
5. 最後に端末表示と画像読み込みを実機で確認する。

注意：エリア背景と仲間画像は接続済みです。UI仮アイコンは一部未使用です。外部素材パックは未取得・未導入です。


Ver.1.0-dev: クエスト目標の調整と隠しデバッグモードを追加。画像素材は引き続き準備段階で、ゲーム画面への新規接続は未実施。


Ver.1.2-devでの接続状況
- companion-1.svg～companion-4.svgを戦闘画面の仲間表示へ接続済み。
- 敵4種は既存PNGを戦闘画面で使用中。ボスは既存SVGを使用。
- forest.svg / desert.svg / snowfield.svg / volcano.svgをエリア選択と冒険画面の背景へ接続済み。
- エリア別の敵出現プールと100階ボス名を設定。
- 外部のTiny Creatures素材パックは未取得・未導入。
