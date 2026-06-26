import {FaUser, FaLock} from "react-icons/fa";

import { useState } from "react";
import "./Login.css";



const Login = () => {
    //armazena as entradas
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    //função que é chamada no envio do formulário
    const handleSubmit = (event) => {
        //impede que a página seja carregada
        event.preventDefault();
        //faz o console log das credenciais, apenas para teste
        console.log(username, password);
    }

  return (
      <div className="container">
        <form onSubmit={handleSubmit}>
            <h1>Registro de ponto</h1>
            <div className="input-field">
                <input type="cpf" placeholder="CPF" onChange={(e) => setUsername(e.target.value)}/>
                <FaUser className="icon" />
            </div>
            <div className="input-field">
                <input type="password" placeholder="Senha" onChange={(e) => setPassword(e.target.value)} />
                <FaLock className="icon" />
            </div>

            <div className="recall-forget">
                <label>
                    <input type="checkbox" />
                    Lembre de mim
                </label>
                <a href="#">Esqueceu a senha?</a>
            </div>
            <button>Registrar</button>
        </form>

      </div>
  );
}

export default Login
