import './App.css'
import { useEffect, useState } from 'react'
import appConfig from './legacy/application/config/appConfig'
import { Dataset } from './legacy/application/dataset/dataset'
import { mountLabelTool } from './legacy/mountLabelTool'

/**
 * 3D-BAT Vite + React 壳：在 #label-tool-viewport 内注入最小 DOM 并动态加载 LabelTool。
 */
function App() {
  const firstDataset = appConfig.datasets[0]?.name ?? '—'
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    void mountLabelTool()
      .then(() => {
        if (!cancelled) {
          setStatus('ready')
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setStatus('error')
          setErrorMessage(e instanceof Error ? e.message : String(e))
          console.error(e)
        }
      })

    return () => {
      cancelled = true
      const vp = document.getElementById('label-tool-viewport')
      if (vp) vp.replaceChildren()
    }
  }, [])

  return (
    <div className="app">
      <header className="app__bar">
        <strong>3D-BAT</strong>
        <span className="app__hint">
          config: {firstDataset} · Dataset.{Dataset.openLabel}
          {status === 'loading' ? ' · 正在加载标注工具…' : null}
          {status === 'ready' ? ' · LabelTool 已挂载' : null}
          {status === 'error' && errorMessage ? ` · 错误: ${errorMessage}` : null}
        </span>
      </header>
      <main className="app__main">
        <div id="label-tool-viewport" className="app__viewport" />
      </main>
    </div>
  )
}

export default App
