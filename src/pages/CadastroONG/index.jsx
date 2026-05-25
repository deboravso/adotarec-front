import Navbar from "../../components/Navbar/Navbar"
import CardCadastroONG from "../../components/CardCadastroONG/CardCadastroONG"

import "./style.css"

function CadastroONG(){
    return(
        <div className="cadastroONG-page">

            <Navbar />

            <main className="cadastroONG-section">

                <CardCadastroONG />

            </main>

        </div>
    )
}

export default CadastroONG