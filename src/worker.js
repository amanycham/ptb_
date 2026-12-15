// GGO Kirito 身内用ツール（Cloudflare Workers）
//
// - GET /            … カスタマイズ＆ダウンロード用ツールページ
// - GET /healthz     … 死活確認
// - それ以外          … 静的アセット（core.css / background.png /
//                      GGO_Kirito.theme.css）をそのまま配信
//
// 注意: BetterDiscord / Vencord はテーマが読み込む外部CSS・画像の
// ドメインを制限している（GitHub / GitLab / Imgur 等が許可）。
// workers.dev は許可リスト外の可能性が高いため、ツールで生成する
// テーマの @import 先と背景画像は既定で GitHub Pages
// (amanycham.github.io) を使う。Workers 側にも同じファイルを
// 置いてあるので、配信先はツール画面で切り替えられる。

const GITHUB_PAGES = "https://amanycham.github.io/ptb_";

function toolPage(origin) {
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>GGO Kirito テーマツール（身内用）</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; background: #141114; color: #f2e9ea;
         max-width: 880px; margin: 0 auto; padding: 24px 16px 48px; line-height: 1.7; }
  h1 { font-size: 1.4rem; border-bottom: 3px solid rgba(255,0,0,.55); padding-bottom: 8px; }
  h2 { font-size: 1.05rem; margin-top: 28px; }
  a { color: #ff6b6b; }
  code { background: rgba(255,255,255,.08); padding: 2px 6px; border-radius: 4px; word-break: break-all; }
  .preview { position: relative; border-radius: 14px; overflow: hidden; height: 320px;
             background: url("${GITHUB_PAGES}/background.png") center / cover no-repeat;
             border: 1px solid rgba(255,255,255,.15); }
  .preview .shade { position: absolute; inset: 0; background: rgba(0,0,0,.3); }
  .preview .side { position: absolute; left: 0; top: 0; bottom: 0; width: 180px;
                   background: rgba(0,0,0,.6); padding: 14px; font-size: .85rem; }
  .preview .chat { position: absolute; left: 180px; right: 0; top: 0; bottom: 0; padding: 14px; }
  .preview .accent { color: #ff0000; font-weight: 700; }
  .preview .msg { background: rgba(0,0,0,.45); border-radius: 10px; padding: 8px 12px; margin-top: 10px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; margin-top: 16px; }
  label { display: block; font-size: .9rem; }
  input[type="text"] { width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #555;
                       background: #1e1a1e; color: #fff; }
  input[type="range"] { width: 100%; }
  .btn { display: inline-block; margin: 14px 10px 0 0; padding: 11px 24px; border-radius: 999px;
         background: rgba(255,0,0,.8); color: #fff; border: 0; font-weight: 700;
         font-size: 1rem; cursor: pointer; text-decoration: none; }
  .btn.sub { background: rgba(255,255,255,.14); }
  .note { font-size: .88rem; color: #cbb; }
  ol { padding-left: 1.4em; }
</style>
</head>
<body>
<h1>GGO Kirito テーマツール（身内用）</h1>
<p>BetterDiscordテーマ「GGO Kirito」の配布・カスタマイズ用ページ。
色や背景の濃さを調整して、自分用のテーマファイルをダウンロードできる。</p>

<div class="preview" id="preview">
  <div class="shade" id="shade"></div>
  <div class="side">
    <div class="accent" id="sideAccent"># general</div>
    <div># random</div>
    <div># voice</div>
  </div>
  <div class="chat">
    <div class="accent" id="chatAccent">GGO Kirito</div>
    <div class="msg">プレビュー表示中。色と濃さは下の設定で変わるよ。</div>
    <div class="msg">ダウンロードしたファイルを themes フォルダに入れるだけ。</div>
  </div>
</div>

<div class="grid">
  <label>メイン色<br><input type="color" id="primary" value="#ff0000"></label>
  <label>背景の暗さ <span id="shadeVal">30</span>%<br>
    <input type="range" id="shadeRange" min="0" max="85" value="30"></label>
  <label>パネルの濃さ <span id="panelVal">60</span>%<br>
    <input type="range" id="panelRange" min="0" max="90" value="60"></label>
  <label>背景画像URL<br><input type="text" id="bg" value="${GITHUB_PAGES}/background.png"></label>
  <label>テーマ本体（core.css）の配信先<br>
    <select id="host">
      <option value="${GITHUB_PAGES}" selected>GitHub Pages（おすすめ・許可ドメイン）</option>
      <option value="${origin}">このWorkers（${origin}）</option>
    </select>
  </label>
</div>

<button class="btn" id="download">カスタムテーマをダウンロード</button>
<a class="btn sub" href="${GITHUB_PAGES}/GGO_Kirito.theme.css" download>デフォルト版をダウンロード</a>
<button class="btn sub" id="copyUrl">このページのURLをコピー</button>

<h2>入れ方</h2>
<ol>
  <li>上のボタンで <code>GGO_Kirito.theme.css</code> をダウンロード</li>
  <li>BetterDiscordの themes フォルダ（<code>%AppData%\\BetterDiscord\\themes</code>）に入れる</li>
  <li>Discord設定 → BetterDiscord → テーマ で有効化。映らなければ Ctrl+R で再読み込み</li>
</ol>

<p class="note">背景画像URLは GitHub / Imgur など、BetterDiscordが許可しているドメインの直リンクにすること。
許可外ドメイン（workers.dev 含む）の画像やCSSはDiscord側でブロックされることがある。
元テーマ: VaporousCreeper作「GGO Kirito」（MITライセンス）</p>

<script>
const $ = (id) => document.getElementById(id);
function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function refresh() {
  const [r, g, b] = hexToRgb($("primary").value);
  const shade = $("shadeRange").value;
  const panel = $("panelRange").value;
  $("shadeVal").textContent = shade;
  $("panelVal").textContent = panel;
  $("shade").style.background = "rgba(0,0,0," + shade / 100 + ")";
  document.querySelector(".preview .side").style.background = "rgba(0,0,0," + panel / 100 + ")";
  $("sideAccent").style.color = $("primary").value;
  $("chatAccent").style.color = $("primary").value;
  $("preview").style.backgroundImage = 'url("' + $("bg").value + '")';
  return { r, g, b, shade, panel };
}
for (const id of ["primary", "shadeRange", "panelRange", "bg"]) {
  $(id).addEventListener("input", refresh);
}
refresh();

$("download").addEventListener("click", () => {
  const { r, g, b, shade, panel } = refresh();
  const host = $("host").value;
  const dark = (a) => "rgba(" + Math.round(r * 0.4) + "," + Math.round(g * 0.4) + "," + Math.round(b * 0.4) + "," + a + ")";
  const css = [
    "/**",
    " * @name GGO Kirito",
    " * @author VaporousCreeper",
    " * @version 1.4.1",
    " * @description A theme with Kirito and Deathgun fighting in GGO (Gun Gale Online). Self-hosted from amanycham/ptb_.",
    " * @source https://github.com/amanycham/ptb_",
    " * @updateUrl ${GITHUB_PAGES}/GGO_Kirito.theme.css",
    " */",
    "",
    "@import url('" + host + "/core.css');",
    "",
    ":root{",
    "     --background: url('" + $("bg").value + "');",
    "     --activetext-colour: white;",
    "     --primary1-colour: rgb(" + r + "," + g + "," + b + ");",
    "     --primary2-colour: rgba(" + r + "," + g + "," + b + ",0.5);",
    "     --primary3-colour: " + dark(0.6) + ";",
    "     --primary4-colour: " + dark(0.4) + ";",
    "     --secondary1-colour: rgba(50,50,50,0.3);",
    "     --secondary2-colour: rgba(100,100,100,0.5);",
    "     --secondary3-colour: rgba(0,0,0," + panel / 100 + ");",
    "     --secondary4-colour: rgba(0,0,0," + shade / 100 + ");",
    "}",
    ""
  ].join("\\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([css], { type: "text/css" }));
  a.download = "GGO_Kirito.theme.css";
  a.click();
  URL.revokeObjectURL(a.href);
});

$("copyUrl").addEventListener("click", async () => {
  await navigator.clipboard.writeText(location.href);
  $("copyUrl").textContent = "コピーした";
  setTimeout(() => { $("copyUrl").textContent = "このページのURLをコピー"; }, 1500);
});
</script>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/healthz") {
      return new Response("ok", {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(toolPage(url.origin), {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-cache",
        },
      });
    }

    // core.css / background.png / GGO_Kirito.theme.css は静的アセット配信
    return env.ASSETS.fetch(request);
  },
};
