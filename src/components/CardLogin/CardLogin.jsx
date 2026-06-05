import "./CardLogin.css"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

const CardLogin = () => {

    const navigate = useNavigate()

    const [login, setLogin] = useState("")
    const [senha, setSenha] = useState("")
    const [erro, setErro] = useState("")

    function fazerLogin(e) {
        e.preventDefault()

        if (!login || !senha) {
            setErro("Preencha todos os campos")
            return
        }

        if (senha.length < 8) {
            setErro("A senha precisa ter pelo menos 8 caracteres")
            return
        }

        setErro("")
        navigate("/adicionar")
    }

    return (
        <div className="login-card">
            <h1 className="login-title">
                Acesse sua conta
            </h1>

            <form className="login-form" onSubmit={fazerLogin}>
                <input
                    type="text"
                    placeholder="E-mail, CPF ou CNPJ"
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />

                {erro && <p className="erro-texto">{erro}</p>}

                <Link to="/recuperar" className="forgot-password">
                    Esqueceu a senha? Clique aqui!
                </Link>

                <div className="login-buttons">
                    <button className="btn-login">
                        Entrar
                    </button>
                    <Link to="/cadastro" className="register-link">
                        <button type="button" className="btn-register">
                            Cadastre-se
                        </button>
                    </Link>
                </div>
            </form>
        </div>
    )
}

export default CardLogin