import "./CardAdicionarPet.css"

import { useState } from "react"

import CardPet from "../CardPet/CardPet"

const CardAdicionarPet = () => {

    const [imagemPreview, setImagemPreview] = useState(null)

    const [nome, setNome] = useState("")

    const [sexo, setSexo] = useState("")

    const [castrado, setCastrado] = useState("")

    const [vacinado, setVacinado] = useState("")

    const [porte, setPorte] = useState("")

    const [idade, setIdade] = useState("")

    const [responsavel, setResponsavel] = useState("")

    const [localizacao, setLocalizacao] = useState("")

    const [comportamento, setComportamento] = useState("")

    const [erro, setErro] = useState("")

    const [pets, setPets] = useState([])

    function carregarImagem(e) {

        const arquivo = e.target.files[0]

        if (arquivo) {

            if (!arquivo.type.startsWith("image/")) {

                setErro("Selecione apenas imagens")
                return

            }

            setImagemPreview(
                URL.createObjectURL(arquivo)
            )

            setErro("")

        }

    }

    function adicionarPet(e) {

        e.preventDefault()

        if (!imagemPreview) {

            setErro("Adicione uma imagem do pet")
            return

        }

        if (nome.trim().length < 2) {

            setErro("O nome do pet precisa ter pelo menos 2 letras")
            return

        }

        if (!sexo) {

            setErro("Selecione o sexo do pet")
            return

        }

        if (!castrado) {

            setErro("Informe se o pet é castrado")
            return

        }

        if (!vacinado) {

            setErro("Informe se o pet é vacinado")
            return

        }

        if (!porte) {

            setErro("Selecione o porte do pet")
            return

        }

        if (idade.trim().length < 2) {

            setErro("Digite a idade aproximada")
            return

        }

        if (responsavel.trim().length < 3) {

            setErro("Digite o nome do responsável")
            return

        }

        if (localizacao.trim().length < 3) {

            setErro("Digite a localização")
            return

        }

        if (comportamento.trim().length < 10) {

            setErro("Descreva melhor o comportamento do pet")
            return

        }

        const novoPet = {

            nome,
            sexo,
            castrado,
            vacinado,
            porte,
            idade,
            responsavel,
            localizacao,
            comportamento,
            imagem: imagemPreview

        }

        setPets([...pets, novoPet])

        setErro("")

        setNome("")
        setSexo("")
        setCastrado("")
        setVacinado("")
        setPorte("")
        setIdade("")
        setResponsavel("")
        setLocalizacao("")
        setComportamento("")
        setImagemPreview(null)

    }

    return (

        <div className="card-add-pet">

            <h1 className="title-add-pet">
                ADICIONAR PET PARA ADOÇÃO
            </h1>

            <form
                className="form-add-pet"
                onSubmit={adicionarPet}
            >

                <div className="upload-area">

                    <label
                        htmlFor="pet-image"
                        className="upload-button"
                    >
                        Adicionar Imagem do Pet
                    </label>

                    <input
                        type="file"
                        id="pet-image"
                        accept="image/*"
                        hidden
                        onChange={carregarImagem}
                    />

                    {
                        imagemPreview && (

                            <img
                                src={imagemPreview}
                                alt="Preview do pet"
                                className="preview-image"
                            />

                        )
                    }

                </div>

                <div className="form-grid">

                    <input
                        type="text"
                        placeholder="Nome do pet"
                        value={nome}
                        maxLength={30}
                        onChange={(e) =>
                            setNome(e.target.value)
                        }
                    />

                    <select
                        value={sexo}
                        onChange={(e) =>
                            setSexo(e.target.value)
                        }
                    >
                        <option value="">
                            Sexo
                        </option>

                        <option>
                            Macho
                        </option>

                        <option>
                            Fêmea
                        </option>
                    </select>

                    <select
                        value={castrado}
                        onChange={(e) =>
                            setCastrado(e.target.value)
                        }
                    >
                        <option value="">
                            Castrado?
                        </option>

                        <option>
                            Sim
                        </option>

                        <option>
                            Não
                        </option>
                    </select>

                    <select
                        value={vacinado}
                        onChange={(e) =>
                            setVacinado(e.target.value)
                        }
                    >
                        <option value="">
                            Vacinado?
                        </option>

                        <option>
                            Sim
                        </option>

                        <option>
                            Não
                        </option>
                    </select>

                    <select
                        value={porte}
                        onChange={(e) =>
                            setPorte(e.target.value)
                        }
                    >
                        <option value="">
                            Porte
                        </option>

                        <option>
                            Pequeno
                        </option>

                        <option>
                            Médio
                        </option>

                        <option>
                            Grande
                        </option>
                    </select>

                    <select
                        value={idade}
                        onChange={(e) =>
                            setIdade(e.target.value)
                        }
                    >

                        <option value="">
                            Idade aproximada
                        </option>

                        <option>
                            Filhote
                        </option>

                        <option>
                            1 ano
                        </option>

                        <option>
                            2 anos
                        </option>

                        <option>
                            3 anos
                        </option>

                        <option>
                            4+ anos
                        </option>

                    </select>

                    <input
                        type="text"
                        placeholder="Responsável pelo pet"
                        value={responsavel}
                        maxLength={40}
                        onChange={(e) =>
                            setResponsavel(e.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="Localização"
                        value={localizacao}
                        maxLength={40}
                        onChange={(e) =>
                            setLocalizacao(e.target.value)
                        }
                    />

                </div>

                <textarea
                    placeholder="Comportamento do pet..."
                    value={comportamento}
                    maxLength={300}
                    onChange={(e) =>
                        setComportamento(e.target.value)
                    }
                />

                {
                    erro &&
                    <p className="erro-texto">
                        {erro}
                    </p>
                }

                <button className="btn-add-pet">
                    Adicionar
                </button>

            </form>

            <div className="pets-grid">

                {
                    pets.map((pet, index) => (

                        <CardPet
                            key={index}
                            pet={pet}
                        />

                    ))
                }

            </div>

        </div>

    )
}

export default CardAdicionarPet