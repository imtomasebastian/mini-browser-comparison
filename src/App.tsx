import { useState } from 'react'
import { Agentation } from 'agentation'
import { DialRoot } from 'dialkit'
import 'dialkit/styles.css'
import { TabBar } from './components/TabBar'
import type { TabVariant } from './transitions'
import styles from './App.module.css'

const variants: TabVariant[] = ['expanded', 'collapsed', 'minimized']

function App() {
  const [variant, setVariant] = useState<TabVariant>('expanded')

  return (
    <div className={styles.app}>
      <div className={styles.variantSwitcher}>
        {variants.map((v) => (
          <button
            key={v}
            onClick={() => setVariant(v)}
            className={`${styles.variantButton} ${variant === v ? styles.active : ''}`}
          >
            {v}
          </button>
        ))}
      </div>

      <div className={styles.browserBarShell}>
        <TabBar variant={variant} />
      </div>

      {import.meta.env.DEV && <Agentation />}
      {import.meta.env.DEV && <DialRoot position="top-right" />}
    </div>
  )
}

export default App
