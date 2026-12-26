set -e
export FRONTEND_URL=http://127.0.0.1:3000 JWT_SECRET=$(openssl rand -base64 48) OPENAI_BASE_URL=http://127.0.0.1:6721/v1 OPENAI_API_KEY=fixture
node ../checks/mock.mjs & mock=$!
node server.js & server=$!
cd ../frontend
node build.mjs --serve & web=$!
trap 'kill "$mock" "$server" "$web"' EXIT
sleep 3
python ../checks/resilience.py
