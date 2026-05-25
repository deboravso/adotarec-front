import "./CardRecuperar.css"

import { useState } from "react"

const CardRecuperar = () => {

    const [login, setLogin] = useState("")

    const [mensagem, setMensagem] = useState("")

    const [erro, setErro] = useState("")

    function recuperarSenha(e){

        e.preventDefault()

        if(!login){

            setErro("Digite seu e-mail, CPF ou CNPJ")
            return

        }

        setErro("")

        setMensagem("Instruções enviadas para recuperação!")

    }

    return (

        <div className="recuperar-card">

            <h1 className="recuperar-title">
                Recuperar senha
            </h1>

            <form
                className="recuperar-form"
                onSubmit={recuperarSenha}
            >

                <input
                    type="text"
                    placeholder="E-mail, CPF ou CNPJ"
                    value={login}
                    onChange={(e) =>
                        setLogin(e.target.value)
                    }
                />

                <div className="recuperar-text">
                    A senha será enviada para o e-mail de cadastro.
                </div>

                {
                    erro &&
                    <p className="erro-texto">{erro}</p>
                }

                {
                    mensagem &&
                    <p className="sucesso-texto">{mensagem}</p>
                }

                <button className="btn-recuperar">
                    Recuperar senha
                </button>

            </form>

        </div>

    )
}

export default CardRecuperar