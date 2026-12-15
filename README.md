# GGO Kirito（自分でデプロイ用）

BetterDiscordテーマ「GGO Kirito」（作者: VaporousCreeper、MITライセンス）を、
このリポジトリ `amanycham/ptb_` から自分で配信するための構成です。

元テーマ: https://github.com/VaporousCreeper/BetterDiscord-ThemesAndPlugins/tree/master/Themes/GGO_Kirito

## ファイル構成

| ファイル | 役割 |
|---|---|
| `GGO_Kirito.theme.css` | BetterDiscordに入れるテーマファイル。本体CSSを自分のPagesから `@import` する |
| `core.css` | テーマ本体CSS（元リポジトリからコピー、MITライセンス） |
| `background.png` | 背景画像（2834×1464）。テーマは自分のPagesのこの画像を参照する |
| `index.html` | Pagesのトップページ（ダウンロード案内） |
| `src/worker.js` | Cloudflare Workers用。身内向けカスタマイズ＆配布ツールページ |
| `wrangler.toml` / `.assetsignore` | Workersのデプロイ設定（静的アセット配信） |
| `.nojekyll` | GitHub PagesでJekyll処理を無効化 |
| `LICENSE` | 元テーマのMITライセンス（コピー時に必須） |

## デプロイ手順（初回だけ）

1. このリポジトリの **Settings → Pages** を開く
2. **Build and deployment → Source** を「Deploy from a branch」にする
3. **Branch** を `main` / `/ (root)` にして **Save**
4. 数分待つと以下で配信される
   - トップ: https://amanycham.github.io/ptb_/
   - 本体CSS: https://amanycham.github.io/ptb_/core.css
   - テーマ: https://amanycham.github.io/ptb_/GGO_Kirito.theme.css

## Workersに公開する（身内用ツール）

カスタマイズ＆配布ツールは Cloudflare Workers で公開する構成になっている。

1. Cloudflareダッシュボード → **Workers & Pages → 作成 → GitHubからインポート** で
   `amanycham/ptb_` を選ぶ
2. ビルドコマンドは空欄、デプロイコマンドは `npx wrangler deploy`、
   ルートディレクトリは `/`（リポジトリ直下）
3. デプロイされると `https://ptb.<アカウント>.workers.dev/` がツールページになる。
   そのURLを身内に渡せば、色・背景の濃さを調整してテーマをダウンロードできる
4. 以後はこのリポジトリにpushするたび自動で再デプロイされる

注意: BetterDiscord / Vencord はテーマが読み込む外部CSS・画像のドメインを
制限していて、workers.dev は許可リスト外の可能性が高い。そのためツールで
生成するテーマの `@import` 先と背景画像は既定で GitHub Pages
（`amanycham.github.io`、許可ドメイン）を使う。Workers側にも同じファイルを
配信しているので、配信先はツール画面で切り替えられる。

## 使い方

1. `GGO_Kirito.theme.css` をダウンロードする
   （https://amanycham.github.io/ptb_/GGO_Kirito.theme.css を右クリック → 名前を付けて保存）
2. BetterDiscordの themes フォルダ（`%AppData%\BetterDiscord\themes`）に入れる
3. Discord設定 → BetterDiscord → テーマ で有効化する

## 更新のしかた

- 色や背景を変えたい: `GGO_Kirito.theme.css` の `:root` の変数を編集してpush
- 本体を直したい: `core.css` を編集してpush
- pushすればPagesに自動で反映される（反映まで数分かかることがある。
  すぐ確認したいときはURL末尾に `?v=2` のように付けてキャッシュを避ける）

## 注意

- 背景画像はこのリポジトリの `background.png` を自分のPagesから配信している
  （`https://amanycham.github.io/ptb_/background.png`）。
  元画像: https://images.alphacoders.com/632/632525.png（権利は各権利者に帰属）
- Pagesを有効化していない間は `@import` 先が404になりテーマが効かない。
  その場合は `@import` を jsDelivr 経由に差し替えるとPagesなしでも動く:
  `https://cdn.jsdelivr.net/gh/amanycham/ptb_@main/core.css`
