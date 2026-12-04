import { useState } from 'react'
import { Login } from './pages/Login'
import { Shell } from './layouts/Shell'

export default function App() {
  const [logged, setLogged] = useState(false)
  const [effects, setEffects] = useState(true)

  return logged
    ? <Shell onLogout={() => setLogged(false)}/>
    : <Login
        onLogin={() => setLogged(true)}
        effects={effects}
        setEffects={setEffects}
      />
}