import "./ModalPet.css"

const ModalPet = ({ pet, fecharModal }) => {
    return (
        <div className="modal-overlay">

            <div className="modal-content">

                <img
                    src={pet.imagem}
                    alt={pet.nome}
                    className="modal-image"
                />

                <h2>
                    Sobre o pet
                </h2>

                <div className="pet-info">

                    <p><strong>Nome:</strong> {pet.nome}</p>
                    <p><strong>Sexo:</strong> {pet.sexo}</p>
                    <p><strong>Castrado:</strong> {pet.castrado}</p>
                    <p><strong>Vacinado:</strong> {pet.vacinado}</p>
                    <p><strong>Porte:</strong> {pet.porte}</p>
                    <p><strong>Idade:</strong> {pet.idade}</p>
                    <p><strong>Responsável:</strong> {pet.responsavel}</p>
                    <p><strong>Localização:</strong> {pet.localizacao}</p>
                    <p><strong>Comportamento:</strong> {pet.comportamento}</p>

                </div>

                <button className="btn-adotar">
                    Quero adotar!
                </button>

                <button
                    className="btn-fechar"
                    onClick={fecharModal}
                >
                    ✕
                </button>

            </div>

        </div>
    )
}

export default ModalPet