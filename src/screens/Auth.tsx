import React, { useState } from 'react'
import { useApp } from '../context'
import { db } from '../database'

export function Auth() {
  const { login } = useApp()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  
  const [name, setName] = useState('')
  const [role, setRole] = useState<'manager' | 'artist'>('manager')
  
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (mode === 'login') {
      const user = db.login(email, password)
      if (user) {
        login(user)
      } else {
        setError('Identifiants incorrects.')
      }
    } else {
      if (!name) return setError('Veuillez entrer un nom.')
      const user = db.signup(email, password, role, name)
      if (user) {
        login(user)
      } else {
        setError('Cet email est déjà utilisé.')
      }
    }
  }

  return (
    <div className="min-h-screen w-full bg-ink-950 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 50% -20%, rgba(200,242,90,0.5), transparent 60%)'
      }} />
      
      <div className="w-full max-w-[400px] z-10">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-lime text-ink-950 font-bold text-3xl flex items-center justify-center rounded-2xl mx-auto mb-4">A</div>
          <h1 className="text-2xl font-bold">Bienvenue sur AXYO</h1>
          <p className="text-white/50 text-[14px] mt-1">Votre espace personnel pour gérer la tournée.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-ink-900 border border-white/10 rounded-3xl p-8 space-y-5 shadow-2xl">
          {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[13px] font-semibold text-center">{error}</div>}
          
          {mode === 'signup' && (
            <div className="space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2">Nom complet</label>
                <input required value={name} onChange={e=>setName(e.target.value)} type="text" className="w-full bg-ink-950 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime transition" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2">Je suis un...</label>
                <select value={role} onChange={e=>setRole(e.target.value as any)} className="w-full bg-ink-950 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime transition">
                  <option value="manager">Manager / Agence</option>
                  <option value="artist">Artiste</option>
                </select>
              </div>
            </div>
          )}

          <div>
            <label className="block text-[12px] font-semibold text-white/70 mb-2">Adresse E-mail</label>
            <input required value={email} onChange={e=>setEmail(e.target.value)} type="email" className="w-full bg-ink-950 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime transition" placeholder="test@axyo.app" />
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-white/70 mb-2">Mot de passe</label>
            <input required value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full bg-ink-950 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime transition" placeholder="••••••••" />
          </div>

          <button type="submit" className="w-full bg-lime text-ink-950 font-bold py-3.5 rounded-xl text-[14px] hover:opacity-90 transition mt-2">
            {mode === 'login' ? 'Se connecter' : "Créer mon compte"}
          </button>
        </form>

        <div className="mt-6 text-center text-[13px] text-white/50">
          {mode === 'login' ? (
            <p>Nouveau sur AXYO ? <button onClick={() => { setMode('signup'); setError('') }} className="text-lime hover:underline font-semibold">Créer un compte</button></p>
          ) : (
            <p>Déjà un compte ? <button onClick={() => { setMode('login'); setError('') }} className="text-lime hover:underline font-semibold">Se connecter</button></p>
          )}
        </div>

        {mode === 'login' && (
          <div className="mt-10 p-4 border border-white/5 rounded-2xl bg-white/[0.02]">
            <div className="text-[11px] uppercase tracking-wider text-white/40 font-bold mb-3 text-center">Identifiants de test</div>
            <div className="flex flex-col gap-2 text-[12px]">
              <div className="flex justify-between">
                <span className="text-white/60">Manager :</span>
                <span className="font-mono text-lime">manager@axyo.app / test1234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Artiste :</span>
                <span className="font-mono text-lime">artiste@axyo.app / test1234</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
