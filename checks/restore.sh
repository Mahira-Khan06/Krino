#!/usr/bin/env bash
# Restricted to generated local databases with test data.
set -eu
port=${TEST_PORT:-27017}
[[ "$port" =~ ^[0-9]+$ ]]
tag=$(openssl rand -hex 8)
src=krino_backup_check_$tag
dest=krino_recovery_check_$tag
export TEST_BASE="mongodb://127.0.0.1:$port/" SRC="$src" DEST="$dest"
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
node --input-type=module <<'JS'
import mongoose from "mongoose"
await mongoose.connect(process.env.TEST_BASE+process.env.SRC)
await mongoose.connection.db.collection("records").insertOne({title:"Hearing",answers:[0,1,1]})
await mongoose.disconnect()
JS
mongodump --quiet --uri "$TEST_BASE$src" --archive="$dir/mock.archive" --gzip
mongorestore --quiet --uri "$TEST_BASE" --archive="$dir/mock.archive" --gzip --nsFrom "$src.*" --nsTo "$dest.*" --stopOnError
node --input-type=module <<'JS'
import mongoose from "mongoose"
import assert from "node:assert/strict"
await mongoose.connect(process.env.TEST_BASE+process.env.DEST)
const db=mongoose.connection.db
assert.deepEqual((await db.collection("records").findOne({title:"Hearing"})).answers,[0,1,1])
for(const name of [process.env.SRC,process.env.DEST]){
 if(!/^krino_(backup|recovery)_check_[0-9a-f]{16}$/.test(name))throw Error()
 await mongoose.connection.getClient().db(name).dropDatabase()
}
await mongoose.disconnect()
console.log("Synthetic backup restored and compared")
JS
