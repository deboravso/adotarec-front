import "./CardCadastroProtetor.css"

import { useState } from "react"

import { FaEye, FaEyeSlash } from "react-icons/fa"

const CardCadastroProtetor = () => {

    const [mostrarSenha, setMostrarSenha] = useState(false)

    const [mostrarConfirmar, setMostrarConfirmar] = useState(false)

    const [email, setEmail] = useState("")

    const [cpf, setCpf] = useState("")

    const [telefone, setTelefone] = useState("")

    const [senha, setSenha] = useState("")

    const [confirmarSenha, setConfirmarSenha] = useState("")

    const [erro, setErro] = useState("")

    function cadastrarProtetor(e){

        e.preventDefault()

        if(!email.includes("@")){

            setErro("Digite um e-mail válido")
            return

        }

        if(cpf.length < 11){

            setErro("Digite um CPF válido")
            return

        }

        if(telefone.length < 10){

            setErro("Digite um telefone válido")
            return

        }

        if(senha.length < 8){

            setErro("A senha precisa ter no mínimo 8 caracteres")
            return

        }

        if(senha !== confirmarSenha){

            setErro("As senhas não coincidem")
            return

        }

        setErro("")

        alert("Protetor cadastrado!")

    }

    return (

        <div className="card-form">

            <h1>
                Cadastro de Protetor
            </h1>

            <form
                className="form-grid"
                onSubmit={cadastrarProtetor}
            >

                <input
                    type="text"
                    placeholder="Nome"
                    required
                />

                <input
                    type="text"
                    placeholder="CPF"
                    value={cpf}
                    onChange={(e) =>
                        setCpf(
                            e.target.value.replace(/\D/g, "")
                        )
                    }
                    maxLength={11}
                    required
                />

                <input
                    type="text"
                    placeholder="Telefone"
                    value={telefone}
                    onChange={(e) =>
                        setTelefone(
                            e.target.value.replace(/\D/g, "")
                        )
                    }
                    maxLength={11}
                    required
                />

                <input
                    type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    required
                />

                <div className="password-input">

                    <input
                        type={mostrarSenha ? "text" : "password"}
                        placeholder="Senha"
                        value={senha}
                        onChange={(e) =>
                            setSenha(e.target.value)
                        }
                        required
                    />

                    <button
                        type="button"
                        className="eye-button"
                        onClick={() =>
                            setMostrarSenha(!mostrarSenha)
                        }
                    >

                        {
                            mostrarSenha
                            ? <FaEyeSlash />
                            : <FaEye />
                        }

                    </button>

                </div>

                <div className="password-input">

                    <input
                        type={mostrarConfirmar ? "text" : "password"}
                        placeholder="Confirmar senha"
                        value={confirmarSenha}
                        onChange={(e) =>
                            setConfirmarSenha(e.target.value)
                        }
                        required
                    />

                    <button
                        type="button"
                        className="eye-button"
                        onClick={() =>
                            setMostrarConfirmar(!mostrarConfirmar)
                        }
                    >

                        {
                            mostrarConfirmar
                            ? <FaEyeSlash />
                            : <FaEye />
                        }

                    </button>

                </div>

                {
                    erro &&
                    <p className="erro-texto">{erro}</p>
                }

                <button>
                    Cadastrar
                </button>

            </form>

        </div>

    )
}

export default CardCadastroProtetor