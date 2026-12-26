set -e
cd ..
node local.mjs >/tmp/krino-local.log 2>&1 & web=$!
trap 'kill "$web"' EXIT
for i in {1..40}; do
 if curl -fsS http://127.0.0.1:3000/api/ready 2>/dev/null; then break; fi
 sleep .5
done
python checks/web.py
