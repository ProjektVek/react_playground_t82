import Home from "../home/Home";
import { useState } from "react";

function Login() {

  const[isLogged, setIsLogged] = useState(false);

  return (
    <>
      {
        isLogged ? (
          <Home 
            titulo="Seja bem-vindo!"
            texto="Login efetuado com sucesso!"
          />
        ) : (
          <div>
            <h1>Componente Login</h1>
            <button onClick={() => setIsLogged(true)}>Entrar</button>
          </div>
        )
      }
    </>
  )
}

export default Login