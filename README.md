# つばめかれんだー 配布用

仕事・私用・シフトなど別々の予定を、1つの画面に重ねて見るカレンダー「つばめかれんだー」の、**開発中の版の配布場所**です。

- ここにはビルド済みのアプリ（iPhone 用 IPA・Android 用 APK）だけを置きます。ソースコードは置きません
- 正式な配布は、将来 App Store / Google Play から行う予定です

## iPhone（SideStore）で入れる

1. SideStore の「Sources」で、次のソースを追加します

   ```
   https://raw.githubusercontent.com/kiosq911/tsubame/main/source.json
   ```

2. 一覧に出る「つばめかれんだー」を入れます
3. 新しい版が出ると、SideStore の更新と、アプリの中の「新しい版があります」の帯の両方から入れ直せます

IPA を直接入れる場合は、[最新のリリース](https://github.com/kiosq911/tsubame/releases/latest) から `.ipa` を落として SideStore で開きます。

## Android で入れる

[最新のリリース](https://github.com/kiosq911/tsubame/releases/latest) から `.apk` を落として入れます（提供元不明のアプリの許可が要ります）。

## ビルドのしくみ（作者用）

- `.github/workflows/build.yml` を、タグを指定して手で動かします（`gh workflow run build.yml -R kiosq911/tsubame -f tag=v0.1.2`）
- 非公開の開発リポを読み取り専用の鍵（Secret: `DEV_REPO_KEY`）で取ってきて、iOS は署名なし、Android はデバッグ鍵でビルドします
- できた IPA・APK をリリースに置き、`source.json` の先頭に新しい版を足します
