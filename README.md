# 中村建設 コーポレートサイト

住宅・リフォーム中心の工務店向けの静的サイトです（HTML/CSS/JS のみ。ビルド不要）。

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
| assets/img/*.svg | 仮の線画イラスト（実写真が揃ったら差し替え） |

## 公開前に差し替えるもの（ソース内の「要差替」コメント）

- 正式社名（株式会社／有限会社など）・代表者名・住所・電話番号・営業時間・定休日
- 建設業許可番号・建築士事務所登録番号・有資格者数・施工エリア
- 実績数字（40年／1,200件／62%）と、その時点・出典
- 施工事例6件（現在は架空のサンプル）と写真
- 代表あいさつ・大工さんの声
- 価格の目安・アフター点検の時期・工期の目安
- お知らせ3件・沿革
- Googleマップの埋め込み（about.html）
- フォームの送信先：contact.html の `data-endpoint` に Formspree 等のURLを入れる（空のままは送信されず thanks.html に移るだけ）
- 検索除外：各ページの `<meta name="robots" content="noindex">`（実データに差し替えたら削除）
- OGP画像（1200×630）。独自ドメインに移すときは canonical / og:url / JSON-LD の URL
- 個人情報の取り扱いの文面（専門家の確認を推奨）
