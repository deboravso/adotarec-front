import Navbar from "../../components/Navbar/Navbar"

import CardCadastro from "../../components/CardCadastro/CardCadastro"

import "./style.css"

function Cadastro() {

  return (

    <div className="cadastro-page">

      <Navbar />

      <main className="cadastro-section">

        <CardCadastro />

      </main>

    </div>

  )

}

export default Cadastro