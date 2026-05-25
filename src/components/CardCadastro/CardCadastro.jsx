import "./CardCadastro.css"
import { FcGoogle } from "react-icons/fc"
import { Link } from "react-router-dom"

const CardCadastro = () => {
    return (
        <div className="card-cadastro">

            <h1>
                Cadastro como
            </h1>

            <div className="cadastro-buttons">

                <Link
                    to="/cadastro/protetor"
                    className="btn-cadastro"
                >
                    Protetor
                </Link>

                <Link
                    to="/cadastro/ong"
                    className="btn-cadastro"
                >
                    ONG
                </Link>

            </div>

            <button className="btn-google-cadastro">

                <FcGoogle size={20} />

                Cadastrar com Google

            </button>

        </div>
    )
}

export default CardCadastro