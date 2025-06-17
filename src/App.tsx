import './App.css'
import Home from './pages/home/Home'
import Contador from './pages/contador/Contador'
import Tarefa from './pages/tarefa/Tarefa'
import Login from './pages/login/Login'
function App() {

  return (
    <>
      <Home 
        titulo="Titulo da Postagem 01"
        texto="Texto da postagem 01"
      />

      <Contador />

      <Tarefa />

      <Login />

    </>
  )
}

export default App
