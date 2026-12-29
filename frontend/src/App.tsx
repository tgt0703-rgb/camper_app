import { useEffect, useState } from 'react'
import heroImage from './assets/camper-safe-hero.jpg'
import './App.css'

function App() {
  const [apiMessage, setApiMessage] = useState('APIに接続中...')

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_BASE_URL

    fetch(`${apiUrl}/api/v1/hello`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('API接続に失敗しました')
        }
        return response.json()
      })
      .then((data) => setApiMessage(data.message))
      .catch(() => setApiMessage('APIに接続できませんでした'))
  }, [])
  return (
    <div className="top-page">
      <header className="header">
        <a href="/" className="logo">
          <span className="logo-icon">🚐</span>
          <span>Camper Safe</span>
        </a>

        <nav className="header-nav">
          <a href="#features">サービス紹介</a>
          <a href="/login" className="login-link">
            ログイン
          </a>
          <a href="/signup" className="signup-button">
            新規登録
          </a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <img
            src={heroImage}
            alt="自然に囲まれたキャンピングカー"
            className="hero-image"
          />

          <div className="hero-overlay">
            <p className="hero-label">FOR A SAFE AND COMFORTABLE JOURNEY</p>
            <h1>
              キャンピングカーの旅を
              <br />
              もっと安心で快適に
            </h1>
            <p className="hero-description">
              旅先の道路情報も、休憩スポットも。
              <br />
              Camper Safeがあなたの旅をサポートします。
            </p>
            <a href="/signup" className="hero-button">
              無料で始める
            </a>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <p className="section-label">FEATURES</p>
            <h2>安心できる旅を、ここから</h2>
            <p>
             旅に必要な情報を、ひとつの場所に。
            </p>
          </div>

          <div className="feature-list">
            <article className="feature-card">
              <div className="feature-icon">🛣️</div>
              <h3>道路規制情報の確認</h3>
              <p>
                車両サイズに応じた道路規制情報を確認。
                高さや幅などの制限を事前に把握し、
                安心できる旅をサポートします。
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">🏕️</div>
              <h3>休憩・仮眠スポット検索</h3>
              <p>
                道の駅やサービスエリアなど、
                キャンピングカーで立ち寄れる
                休憩スポットを探せます。
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">📍</div>
              <h3>おすすめスポットの共有</h3>
              <p>
                キャンピングカーオーナーのおすすめ情報から、
                次の旅で訪れたいスポットを見つけられます。
              </p>
            </article>
          </div>
        </section>

        <section className="cta">
          <h2>次の旅をもっと安心なものに</h2>
          <p>Camper Safeで、新しい旅を始めませんか？</p>
          <a href="/signup" className="cta-button">
            無料で新規登録
          </a>
        </section>
      </main>
      <p className="api-status">{apiMessage}</p>

      <footer className="footer">
        <p>© 2026 Camper Safe</p>
      </footer>
    </div>
  )
}

export default App
