import { useQuery } from '@tanstack/react-query'

async function fetchHealth(): Promise<{ status: string }> {
  const response = await fetch('/health')
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

function App() {
  const { data, error, isPending } = useQuery({ queryKey: ['health'], queryFn: fetchHealth })

  return (
    <main>
      <h1>SmartTwin</h1>
      <p>Backend status: {isPending ? 'checking…' : error ? 'unreachable' : data.status}</p>
    </main>
  )
}

export default App
