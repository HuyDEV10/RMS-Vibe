#!/bin/sh
# Khởi tạo database cho Docker Compose (W7): chạy migration rồi seed showcase.
# Chạy lại an toàn: seed showcase từ chối schema đã có dữ liệu, trường hợp đó được bỏ qua.
set -u

echo "[db-init] Chạy migration trên schema ${DB_DATABASE}"
node node_modules/typeorm/cli.js migration:run -d dist/database/data-source.js --transaction each || exit 1

echo "[db-init] Seed showcase"
output=$(node dist/database/seed-showcase.js --schema "${DB_DATABASE}" 2>&1)
status=$?
echo "${output}"
if [ "${status}" -ne 0 ]; then
  if echo "${output}" | grep -q "Schema đã có dữ liệu"; then
    echo "[db-init] Schema đã được seed từ lần chạy trước, bỏ qua seed."
    exit 0
  fi
  exit "${status}"
fi
echo "[db-init] Hoàn tất"
