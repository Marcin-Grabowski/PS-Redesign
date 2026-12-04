#!/bin/sh
# Build with the component preview and serve it on port 3200 for tests/visual/*.mjs. Stop with: kill $(cat tests/visual/out/server.pid)
cd "$(dirname "$0")/../.." || exit 1
PS_UI_PREVIEW=1 npx next build > tests/visual/out/build.log 2>&1 || { tail -30 tests/visual/out/build.log; exit 1; }
PS_UI_PREVIEW=1 npx next start --port 3200 > tests/visual/out/server.log 2>&1 &
echo $! > tests/visual/out/server.pid
for i in $(seq 1 40); do curl -s -o /dev/null http://localhost:3200/ && exit 0; sleep 0.5; done
echo "server did not start"; exit 1
