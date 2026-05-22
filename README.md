# ワンウェイレンタカー 空き枠フィルター

トヨタレンタカー「片道GO!」ページで予約済み車両を非表示にし、空き車両だけを表示するブラウザ拡張機能です。

> **注意:** 本拡張機能は非公式です。トヨタ自動車株式会社およびトヨタモビリティサービス株式会社とは一切関係ありません。

> **免責事項:** 本ツールはユーザー自身のブラウザ表示をカスタマイズするものであり、サーバーへの追加リクエストやデータの送信は一切行いません。利用は自己責任でお願いします。対象サイトの利用規約を遵守してください。

## 機能

- 予約済み車両（`show-entry-end`クラス）を非表示にします
- ポップアップからフィルターのON/OFFを切り替えられます
- データの収集や外部通信は一切行いません

## インストール方法

### Chrome

1. このリポジトリをクローンまたはダウンロードします
   ```
   git clone https://github.com/kohtahorike/oneway-rental-filter.git
   ```
2. Chromeで `chrome://extensions` を開きます
3. 右上の「デベロッパーモード」をONにします
4. 「パッケージ化されていない拡張機能を読み込む」をクリックします
5. `chrome-extension` フォルダを選択します

### Safari（macOS）

Safari Web Extensionとして利用するには、Xcodeでのビルドが必要です。

#### 前提条件

- macOS
- Xcode（App Storeから無料でインストール可能）
- Xcode Command Line Tools

#### 手順

1. このリポジトリをクローンします
   ```
   git clone https://github.com/kohtahorike/oneway-rental-filter.git
   ```
2. ターミナルで以下のコマンドを実行し、Xcodeプロジェクトに変換します
   ```
   xcrun safari-web-extension-converter safari-extension --app-name "ワンウェイレンタカー空き枠フィルター" --bundle-identifier com.example.oneway-filter
   ```
3. Xcodeが自動的に開くので、左上の再生ボタン（▶）をクリックしてビルドします
4. 「Safariの環境設定」→「拡張機能」を開きます
5. 「ワンウェイレンタカー空き枠フィルター」にチェックを入れて有効にします

> **補足:** Safariの「開発」メニュー →「未署名の拡張機能を許可」を有効にする必要がある場合があります。

## 使い方

1. [片道GO!のページ](https://cp.toyota.jp/rentacar/)にアクセスします
2. 拡張機能が自動的に予約済み車両を非表示にします
3. ツールバーのアイコンをクリックするとフィルターのON/OFFを切り替えられます

## ライセンス

[MIT License](LICENSE)

## プライバシーポリシー

[Privacy Policy](privacy-policy.md)
