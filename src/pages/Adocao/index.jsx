import { useState } from "react"

import Navbar from "../../components/Navbar/Navbar"
import ModalPet from "../../components/ModalPet/ModalPet"
import CardPet from "../../components/CardPet/CardPet"

import "./style.css"

import oreoImg from "../../assets/oreo.png"

function Adocao(){

    const [petSelecionado, setPetSelecionado] = useState(null)

    const pets = [
        {
            nome: "Oreo",
            sexo: "Macho",
            castrado: "Sim",
            vacinado: "Sim",
            porte: "Médio",
            idade: "1 ano",
            responsavel: "Quatro patinhas",
            localizacao: "Recife-PE",
            comportamento: "Sociável com pessoas e animais",
            imagem: oreoImg
        }
    ]

    return(
        <div className="adocao-page">

            <Navbar />

            <main className="adocao-container">

                <h1 className="adocao-title">
                    PETS DISPONÍVEIS PARA ADOÇÃO
                </h1>

                <div className="pets-grid">

                    {pets.map((pet, index) => (

                        <CardPet
                            key={index}
                            pet={pet}
                            abrirModal={setPetSelecionado}
                        />

                    ))}

                </div>

            </main>

            {petSelecionado && (

                <ModalPet
                    pet={petSelecionado}
                    fecharModal={() => setPetSelecionado(null)}
                />

            )}

        </div>
    )
}

export default Adocao