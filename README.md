# ワンウェイレンタカー 空き枠フィルター

トヨタレンタカー「片道GO!」ページで予約済み車両を非表示にし、空き車両だけを表示するブラウザ拡張機能です。

> **注意:** 本拡張機能は非公式です。トヨタ自動車株式会社およびトヨタモビリティサービス株式会社とは一切関係ありません。

> **免責事項:** 本ツールはユーザー自身のブラウザ表示をカスタマイズするものであり、サーバーへの追加リクエストやデータの送信は一切行いません。利用は自己責任でお願いします。対象サイトの利用規約を遵守してください。

## 機能

- 予約済み車両（`show-entry-end`クラス）を非表示にします
- ブックマークレットまたはポップアップからフィルターのON/OFFを切り替えられます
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

### Safari / その他のブラウザ（ブックマークレット）

Xcodeやビルド不要で、どのブラウザでも使えます。

1. 以下のコードをコピーします
   ```
   javascript:void(function(){var s=document.getElementById("katamichi-filter-style");if(s){s.remove()}else{s=document.createElement("style");s.id="katamichi-filter-style";s.textContent=".show-entry-end{display:none!important}";document.head.appendChild(s)}})()
   ```
2. ブラウザで適当なページをブックマークに追加します
3. 追加したブックマークを編集し、URLを上記のコードに置き換えます
4. 名前を「空き枠フィルター」などに変更します

## 使い方

1. [片道GO!のページ](https://cp.toyota.jp/rentacar/)にアクセスします
2. **Chrome拡張機能の場合:** 自動的に予約済み車両を非表示にします。ツールバーのアイコンからON/OFF切り替え可能です
3. **ブックマークレットの場合:** ブックマークをクリックするとフィルターがON/OFFで切り替わります

## ライセンス

[MIT License](LICENSE)

## プライバシーポリシー

[Privacy Policy](privacy-policy.md)
