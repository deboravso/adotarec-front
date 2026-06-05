import Navbar from "../../components/Navbar/Navbar"
import CardPetsAdicionados from "../../components/CardPetsAdicionados/CardPetsAdicionados"
import "./style.css"

function PetsAdicionados() {
    return (
        <div className="pets-adicionados-page">
            <Navbar />
            <main className="pets-adicionados-container">
                <CardPetsAdicionados />
            </main>
        </div>
    )
}

export default PetsAdicionados