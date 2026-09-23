import { Navigate, Route, Routes } from 'react-router-dom'

function Home() {
  return (
    <main>
      <h1>Hushly</h1>
      <p>Your life, your volume.</p>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App