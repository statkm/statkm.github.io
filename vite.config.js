import react from '@vitejs/plugin-react'
import { execSync } from 'node:child_process'
import { defineConfig } from 'vite'

// 最終更新日 = 最新コミットの日付 (取れなければビルド日)。表示形式は 13Sep2026 (日本時間)
function updatedAt() {
  let date = new Date()
  try {
    date = new Date(execSync('git log -1 --format=%cI', { encoding: 'utf8' }).trim())
  } catch {
    // git が使えない環境ではビルド日を使う
  }
  // 日本時間に直してから日付を取り出す (en-GB の Intl は "Sept" になるので月名は固定)
  const jst = new Date(date.getTime() + 9 * 60 * 60 * 1000)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const day = String(jst.getUTCDate()).padStart(2, '0')
  return `${day}${months[jst.getUTCMonth()]}${jst.getUTCFullYear()}`
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  define: {
    __UPDATED_AT__: JSON.stringify(updatedAt()),
  },
})
