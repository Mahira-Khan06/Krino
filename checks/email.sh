set -e
cd ../frontend
node build.mjs
dir=$(mktemp -d)
export OUTBOX="$dir/mail"
node ../checks/email.mjs & pid=$!
trap 'kill "$pid"; rm -rf "$dir"' EXIT
sleep 2
python ../checks/email.py
