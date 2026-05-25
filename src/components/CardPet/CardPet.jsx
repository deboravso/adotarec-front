import "./CardPet.css"

const CardPet = ({ pet, abrirModal }) => {
    return (
        <div className="pet-card">

            <img
                src={pet.imagem}
                alt={pet.nome}
            />

            <button
                onClick={() => abrirModal(pet)}
            >
                Conheça {pet.nome}
            </button>

        </div>
    )
}

export default CardPet