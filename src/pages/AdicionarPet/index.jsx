import Navbar from "../../components/Navbar/Navbar"
import CardAdicionarPet from "../../components/CardAdicionarPet/CardAdicionarPet"

import "./style.css"

function AdicionarPet(){
    return(
        <div className="add-pet-page">

            <Navbar />

            <main className="add-pet-container">

                <CardAdicionarPet />

            </main>

        </div>
    )
}

export default AdicionarPet