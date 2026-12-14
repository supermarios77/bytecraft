cd "$(dirname "$0")"
python3 -m http.server 8765 --bind 127.0.0.1 >/dev/null 2>&1 & S=$!
sleep 1
for n in ${*:-a b c}; do
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=metal --enable-gpu --hide-scrollbars --window-size=1440,900 --virtual-time-budget=15000 --user-data-dir=/private/tmp/claude-503/s/017983147107/scratchpad/chrome2 --screenshot=$PWD/$n.png http://127.0.0.1:8765/$n.html 2>/dev/null
done
kill $S
