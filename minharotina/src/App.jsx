import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a
          href="https://www.linkedin.com/in/emmanuel-meireles-silva/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/emmanuelmeireles"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
      <h1>Emmanuel Meireles Silva</h1>

      <h2>Essa é minha Rotina</h2>
      <p>
        Acordo de manhã sempre atrasado, pois chego muito cansado da faculdade.
      </p>
      <p>
        Geralmente não como nada, pois não tenho coragem de fazer comida.
      </p>
      <p>
        Dou comida à minha gatinha e, logo após, vou tomar banho para me preparar
        para dormir.
      </p>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Dê aqui Seu LIKE {count}
        </button>
      </div>
      <p className="read-the-docs">
        Acesse meus perfis no LinkedIn e no GitHub.
      </p>
    </>
  )
}

export default App
