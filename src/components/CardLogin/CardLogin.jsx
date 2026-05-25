import "./CardLogin.css"

import { Link } from "react-router-dom"

import { FcGoogle } from "react-icons/fc"

import { FaEye, FaEyeSlash } from "react-icons/fa"

import { useState } from "react"

const CardLogin = () => {

    const [mostrarSenha, setMostrarSenha] = useState(false)

    const [login, setLogin] = useState("")

    const [senha, setSenha] = useState("")

    const [erro, setErro] = useState("")

    function fazerLogin(e){

        e.preventDefault()

        if(!login || !senha){

            setErro("Preencha todos os campos")
            return

        }

        if(senha.length < 8){

            setErro("A senha precisa ter pelo menos 8 caracteres")
            return

        }

        setErro("")

        alert("Login realizado!")

    }

    return (

        <div className="login-card">

            <h1 className="login-title">
                Acesse sua conta
            </h1>

            <form
                className="login-form"
                onSubmit={fazerLogin}
            >

                <input
                    type="text"
                    placeholder="E-mail, CPF ou CNPJ"
                    value={login}
                    onChange={(e) =>
                        setLogin(e.target.value)
                    }
                />

                <div className="password-input">

                    <input
                        type={mostrarSenha ? "text" : "password"}
                        placeholder="Digite sua senha"
                        value={senha}
                        onChange={(e) =>
                            setSenha(e.target.value)
                        }
                    />

                    <button
                        type="button"
                        className="eye-button"
                        onClick={() =>
                            setMostrarSenha(!mostrarSenha)
                        }
                    >

                        {mostrarSenha
                            ? <FaEyeSlash />
                            : <FaEye />
                        }

                    </button>

                </div>

                {
                    erro &&
                    <p className="erro-texto">{erro}</p>
                }

                <Link to="/recuperar" className="forgot-password">
                    Esqueceu a senha? Clique aqui!
                </Link>

                <div className="login-buttons">

                    <button className="btn-login">
                        Entrar
                    </button>

                    <Link to="/cadastro" className="register-link">

                        <button
                            type="button"
                            className="btn-register"
                        >
                            Cadastre-se
                        </button>

                    </Link>

                </div>

                <button
                    type="button"
                    className="btn-google"
                >
                    <FcGoogle size={22} />

                    Entrar com Google
                </button>

            </form>

        </div>

    )
}

export default CardLogin