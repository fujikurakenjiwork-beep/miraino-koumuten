# ミライノ工務店 コーポレートサイト（業界別モデルサイト）

住宅・リフォーム中心の工務店向けの静的サイトです（HTML/CSS/JS のみ。ビルド不要）。
MIRAI ASSIST の業界別モデルサイトで、社名「ミライノ工務店」は架空です（2026-12-01、実在企業との重複を避けるため「中村建設」から変更）。

## 手元で見る

```powershell
python -m http.server 3135 --directory C:\Projects\nakamura-kensetsu
```

ブラウザで http://localhost:3135/ を開きます。

## ページ構成

| ファイル | 内容 |
|---|---|
| index.html | トップ（線画のKV・暮らしのシーン6つ・実績数字・施工事例・人の声・お知らせ） |
| service.html | 住まいづくり（6つのシーン／流れ／よくあるご質問） |
| works.html | 施工事例（種類で絞り込み） |
| about.html | 会社案内（代表あいさつ／3つの約束／会社概要／沿革／アクセス） |
| news.html | お知らせ一覧 |
| contact.html | ご相談フォーム＋個人情報の取り扱い |
| thanks.html | 送信完了 |
| assets/style.css, assets/main.js | 全ページ共通 |

## 公開前に差し替えるもの（ソース内の「要差替」コメント）

- 正式社名（株式会社／有限会社など）・代表者名・住所・電話番号・営業時間・定休日
- 建設業許可番号・建築士事務所登録番号・有資格者数・施工エリア
- 実績数字（40年／1,200件／62%）と、その時点・出典
- 施工事例6件（現在は架空のサンプル）と写真（今はイメージ写真）
- 代表あいさつ・大工さんの声
- 価格の目安・アフター点検の時期・工期の目安
- お知らせ3件・沿革
- Googleマップの埋め込み（about.html）
- フォームの送信先：contact.html の `data-endpoint` に Formspree 等のURLを入れる（空のままは送信されず thanks.html に移るだけ）
- 検索除外：各ページの `<meta name="robots" content="noindex">`（モデルサイトのため外さない）
- OGP画像（1200×630）。独自ドメインに移すときは canonical / og:url / JSON-LD の URL
- 個人情報の取り扱いの文面（専門家の確認を推奨）

## 写真について（すべてイメージ）

- 写真はすべて **Unsplash** の無料写真（Unsplash License：商用可・クレジット任意）を `images.unsplash.com` から直接読み込んでいます。
- 実在企業のサイトの写真・文章は使っていません。
- 「写真はイメージ」の注記を、トップのギャラリー・施工事例・各ページ冒頭・フッターに入れています。
- 実案件に転用する場合は、その会社の実際の施工写真に差し替えます。WebP/AVIF に変換して `assets/img/` に置き、HTML の `src` を書き換えてください。イメージ写真を残す場合も、ダウンロードして同梱し、外部読み込みをなくします。

| 使用箇所 | 撮影者（Unsplash） | 画像ID |
|---|---|---|
| トップKV（線画の中の家） | Se. Tsuchiya | photo-1636680463293-7d7a81e24799 |
| コンセプト Draw / Build | Daniel McCullough / Troy Mortier | photo-1503387762-592deb58ef4e / photo-1785585508606-36e0b82f4887 |
| 暮らしのシーン：家族が増えた | Avi Varma | photo-1763312223638-5fb9f05ce4c0 |
| 暮らしのシーン：台所 | GoodLifeConstruction | photo-1771888703722-ee7ad9143a67 |
| 暮らしのシーン：階段・施工事例M様 | Clay Banks | photo-1771354959667-96360bf59eab |
| 暮らしのシーン：冬の朝・施工事例ページ冒頭 | Yosuke Ota | photo-1764445274425-f6bcdd84bbd4 |
| 暮らしのシーン：受け継いだ家 | PJH | photo-1767520046028-ea9290769c28 |
| 暮らしのシーン：外壁・屋根 | Sergej | photo-1763665814538-8ba04597286c |
| 和室の帯（数字の手前） | Yosuke Ota | photo-1764445274424-47bbc216073b |
| 施工事例 S様 / K様 / T様 | Clay Banks / Clay Banks / jerry chen | photo-1721932423849-e9033192b190 / photo-1788217158679-5f7a52049ecc / photo-1773660111368-1f87eb7cd483 |
| 施工事例 Y様 / H様 | ayumi kubo / Michael Jasmund | photo-1693664681816-f7f8422758f0 / photo-1518736346281-76873166a64a |
| ギャラリー（7枚） | Yosuke Ota / Sayless studios / Craft Kitties / Clay Banks / Alan Jiang / Ibrar Tariq / HENG YIN | photo-1764445274404-f2e14fd3f20c / photo-1769736438943-3c57cbd02c22 / photo-1659930087003-2d64e33181f7 / photo-1761656630581-69a58e4e1c09 / photo-1768666197944-599ea736a4f7 / photo-1781344334947-60c704bafd51 / photo-1788296817269-8df0458ab799 |
| 人の声（職人の手元） | Minh Đức | photo-1779031242515-205111711b23 |
| 住まいづくり冒頭 | Sayless studios | photo-1769736438943-3c57cbd02c22 |
| 会社案内 冒頭 / 代表あいさつ | 5010 / Paul Trienekens | photo-1759310707083-997d19da3fe8 / photo-1561297331-a9c00b9c2c44 |

撮影者名は `C:/Projects/nakamura-kensetsu-renewal-demo/docs/IMAGE_SOURCES.md` の記録によります。
