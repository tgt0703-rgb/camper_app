import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('読み込み中...')

  useEffect(() => {
    fetch('https://glowing-guide-5vq7q5r7v9qpc4vw4-3000.app.github.dev/api/v1/hello')
      .then((response) => {
        if (!response.ok) {
          throw new Error('APIリクエストに失敗しました')
        }
        return response.json()
      })
      .then((data) => {
        setMessage(data.message)
      })
      .catch(() => {
        setMessage('APIとの通信に失敗しました')
      })
  }, [])

  return (
    <main>
      <h1>Camper Safe</h1>
      <p>Rails APIからのメッセージ：</p>
      <p>{message}</p>
    </main>
  )
}

export default App