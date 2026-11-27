#!/bin/sh
set -e
mkdir -p dist
{ cat src/head.html; echo '<script>'; cat src/data.js src/data2.js src/engine.js src/ui1.js src/ui2.js src/ui3.js src/ui4.js; echo '</script>'; echo '</body></html>'; } > dist/index.html
wc -c dist/index.html
