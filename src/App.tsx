import { Agentation } from 'agentation'
import { DialRoot } from 'dialkit'
import 'dialkit/styles.css'
import { MiniBrowser } from './components/MiniBrowser'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <MiniBrowser />
      {import.meta.env.DEV && <Agentation />}
      {import.meta.env.DEV && <DialRoot position="top-right" />}
    </div>
  )
}

export default App
