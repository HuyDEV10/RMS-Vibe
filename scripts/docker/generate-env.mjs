// Sinh .env cho Docker Compose từ .env.example, thay mọi giá trị replace_me bằng secret ngẫu nhiên.
// Dùng: node scripts/docker/generate-env.mjs [--force]
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const target = join(root, '.env');
if (existsSync(target) && !process.argv.includes('--force')) {
  console.error('.env đã tồn tại. Thêm --force để ghi đè.');
  process.exit(1);
}

// 32 byte ngẫu nhiên mã hóa base64url cho ra đúng 43 ký tự, khớp kiểm tra của backend và AI Service.
const secret = () => randomBytes(32).toString('base64url');
const lines = readFileSync(join(root, '.env.example'), 'utf8').split(/\r?\n/);
const output = lines.map(line => line.replace(/^([A-Z_]+)=replace_me$/, (_, name) => `${name}=${secret()}`));
writeFileSync(target, output.join('\n'), { mode: 0o600 });
console.log(`Đã tạo ${target}. Mật khẩu tài khoản showcase nằm trong các biến SHOWCASE_*.`);
