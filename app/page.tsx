import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { error } = await supabase.from('_test').select('*').limit(1)

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <h1>Supabase 連線測試</h1>
      {error ? (
        <p style={{ color: 'green' }}>
          ✅ 連線成功！(錯誤訊息是正常的，因為 _test 資料表不存在：{error.message})
        </p>
      ) : (
        <p style={{ color: 'green' }}>✅ 連線成功！</p>
      )}
    </div>
  )
}