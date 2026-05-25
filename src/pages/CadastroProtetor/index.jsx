import Navbar from "../../components/Navbar/Navbar"
import CardCadastroProtetor from "../../components/CardCadastroProtetor/CardCadastroProtetor"

import "./style.css"

function CadastroProtetor(){
    return(
        <div className="cadastroProtetor-page">

            <Navbar />

            <main className="cadastroProtetor-section">

                <CardCadastroProtetor />

            </main>

        </div>
    )
}

export default CadastroProtetor