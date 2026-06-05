import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaTrash } from "react-icons/fa"
import "./CardPetsAdicionados.css"
import oreo from "../../assets/oreo.png"

const CardPetsAdicionados = () => {
    const navigate = useNavigate()

    const [pets, setPets] = useState([
    { id: 1, foto: oreo, nome: "Oreo" } //remover quando tiver o back
])

    function removerPet(id) {
        setPets(pets.filter(pet => pet.id !== id))
    }

    return (
        <div className="card-pets-adicionados">
            <h2 className="card-pets-titulo">PETS ADICIONADOS</h2>

            <div className="pets-grid">
                {pets.map(pet => (
                    <div className="pet-card" key={pet.id}>
                        <div className="pet-foto">
                            {pet.foto
                                ? <img src={pet.foto} alt={pet.nome} />
                                : <div className="pet-foto-placeholder" />
                            }
                        </div>
                        <button
                            className="btn-remover"
                            onClick={() => removerPet(pet.id)}
                        >
                            <FaTrash size={14} />
                            Remover Pet
                        </button>
                    </div>
                ))}

                <div
                    className="pet-card pet-card-adicionar"
                    onClick={() => navigate("/adicionar")}
                >
                    <span className="btn-adicionar-novo">+</span>
                </div>
            </div>
        </div>
    )
}

export default CardPetsAdicionados