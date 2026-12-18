# レジ金カウント
GitHub Pages で動作する静的 Web アプリ（PWA）。

## 公開方法
1. GitHub にログインして公開リポジトリ（例: reji-count）を作成。
2. ZIP を展開し、中身のファイルをリポジトリの直下にアップロード。
3. Settings → Pages → Deploy from a branch → main → / (root) → Save。
4. Pages に表示される URL を Safari で開く。
5. 共有メニュー → ホーム画面に追加。

金種別の枚数・現金合計・釣銭準備金・帳簿との差額・履歴を管理できます。
初回オンライン読み込み後、オフラインでも使えます（対応ブラウザ）。
入力と履歴は端末・ブラウザごとの localStorage に保存されます。
旧サイトの履歴は URL が異なるため自動移行されません。端末間の同期はありません。
更新時は service-worker.js の CACHE_NAME の末尾のバージョンを変更してください。
