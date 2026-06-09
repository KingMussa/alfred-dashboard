import { createClient } from '@/utils/supabase/server'

export default async function Home() {
  const supabase = await createClient()

  const { data: todos } = await supabase.from('todos').select()

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Alfred Dashboard</h1>
      <pre>{JSON.stringify(todos, null, 2)}</pre>
    </main>
  )
}
