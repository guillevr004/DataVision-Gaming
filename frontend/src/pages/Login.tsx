import { useState } from 'react'
import type { FormEvent } from 'react'
import { MatrixRain } from '../components/MatrixRain'
import { Logo } from '../components/Logo'
import { Badge } from '../components/Badge'
import { Field } from '../components/Field'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'

export function Login({ onLogin, effects, setEffects }: { onLogin: () => void; effects: boolean; setEffects: (v: boolean) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault(); setSubmitted(true)
    if (email.includes('@') && password.length >= 6) onLogin()
  }
  return <main className="login-screen">
    <MatrixRain disabled={!effects}/>
    <div className="login-grid" />
    <button className="effects-toggle login-toggle" onClick={() => setEffects(!effects)}><span className={effects ? 'on' : ''}/>{effects ? 'Efectos activos' : 'Efectos desactivados'}</button>
    <section className="login-intro">
      <Logo />
      <div className="terminal-kicker"><span>SYS://</span> INTELIGENCIA DE MERCADO</div>
      <h1>DECODIFICA<br/>EL <em>MERCADO.</em></h1>
      <p>Transforma datos históricos de videojuegos en decisiones estratégicas mediante análisis visual e inteligencia exploratoria.</p>
      <div className="login-stats"><div><b>16.5K+</b><span>REGISTROS</span></div><div><b>40</b><span>AÑOS DE DATOS</span></div><div><b>12</b><span>GÉNEROS</span></div></div>
      <small className="source-note">FUENTE DE REFERENCIA // VIDEO GAME SALES — KAGGLE</small>
    </section>
    <section className="login-panel">
      <div className="panel-screws"><i/><i/><i/><i/></div>
      <div className="login-heading"><span>ACCESO_01</span><Badge>ENTORNO DEMO</Badge></div>
      <h2>Bienvenido de nuevo</h2>
      <p>Accede a tu terminal de análisis.</p>
      <form onSubmit={submit}>
        <Field label="CORREO ELECTRÓNICO" placeholder="analista@datavision.io" value={email} onChange={setEmail} error={submitted && !email.includes('@') ? 'Introduce un correo electrónico válido.' : undefined}/>
        <Field label="CONTRASEÑA" placeholder="Mínimo 6 caracteres" type="password" value={password} onChange={setPassword} error={submitted && password.length < 6 ? 'La contraseña debe tener al menos 6 caracteres.' : undefined}/>
        <div className="form-meta"><label><input type="checkbox"/> Recordarme</label><button type="button">¿Olvidaste tu contraseña?</button></div>
        <Button type="submit" className="full">INICIAR SESIÓN <Icon name="arrow" size={16}/></Button>
      </form>
      <div className="or"><span/>O ACCESO RÁPIDO<span/></div>
      <Button variant="secondary" icon="gamepad" className="full" onClick={onLogin}>EXPLORAR DEMO</Button>
      <p className="signup">¿Nuevo en DataVision? <button>Crear cuenta</button></p>
      <div className="security"><Icon name="check" size={14}/> PROTOTIPO ACADÉMICO · SIN DATOS REALES DE USUARIO</div>
    </section>
  </main>
}