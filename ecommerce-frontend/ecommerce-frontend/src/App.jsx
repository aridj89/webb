import { useState } from 'react'
import Background from './components/backround'
import Header from './components/Header'
import About from './components/About'
import Home from './components/Home'
import SignUp from './components/SignUp'
import SignIn from './components/SignIn'
import Dashboard from './components/Dashboard'
import AdminDashboard from './components/AdminDashboard'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [user, setUser] = useState(null)

  const handleLogout = () => {
    import('./services/api').then(({ default: api }) => api.logout())
    setUser(null)
    setCurrentPage('home')
  }

  return (
    <Background>
      {currentPage !== 'signup' && currentPage !== 'signin' && (
        <Header
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          user={user}
          onLogout={handleLogout}
        />
      )}
      <div className="layout">
        <main className="main-content">
          {currentPage === 'home' && <Home />}
          {currentPage === 'about' && <About />}
          {currentPage === 'signup' && <SignUp setCurrentPage={setCurrentPage} />}
          {currentPage === 'signin' && <SignIn setCurrentPage={setCurrentPage} setUser={setUser} />}
          {currentPage === 'dashboard' && <Dashboard user={user} />}
          {currentPage === 'adminDashboard' && <AdminDashboard user={user} setUser={setUser} setCurrentPage={setCurrentPage} />}
        </main>
      </div>

      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="liquid">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.01 0.02"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="12"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </Background>
  )
}

export default App
