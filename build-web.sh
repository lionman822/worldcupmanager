#!/bin/sh
# 生成 GitHub Pages 用的 PWA 版本：在单文件游戏里加入 manifest、图标和离线缓存
set -e
cd "$(dirname "$0")"
./build.sh >/dev/null
OUT=${1:-../worldcupmanager}
mkdir -p "$OUT"
python3 - "$OUT" <<'PY'
import sys
out=sys.argv[1]
h=open('dist/index.html',encoding='utf8').read()
head='''<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0b111c">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="世界杯经理">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" type="image/png" href="icon-192.png">
'''
reg='<script>if("serviceWorker" in navigator)addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});</script>\n'
assert '<title>' in h and '</body>' in h
h=h.replace('<title>',head+'<title>',1).replace('</body>',reg+'</body>',1)
open(out+'/index.html','w',encoding='utf8').write(h)
PY
cp web/manifest.webmanifest web/sw.js web/*.png "$OUT"/
mkdir -p "$OUT/src"; cp src/* "$OUT/src/"; cp build.sh build-web.sh "$OUT/"; mkdir -p "$OUT/web"; cp web/* "$OUT/web/"
touch "$OUT/.nojekyll"
