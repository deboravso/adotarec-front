import "./Navbar.css"
import logo from "../../assets/logo-adotarec.jpg"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const navigate = useNavigate()

    const logado = true // troque para true para testar o estado logado

    function sair() {
        setMenuOpen(false)
        navigate("/")
    }

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <img src={logo} alt="Logo AdotaRec" className="navbar-logo"/>
                <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
                    <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
                    <li><Link to="/adocao" onClick={() => setMenuOpen(false)}>Pets</Link></li>
                    {logado && (
                        <li><Link to="/pets-adicionados" onClick={() => setMenuOpen(false)}>Pets Adicionados</Link></li>
                    )}
                    {!logado && (
                        <>
                            <li className="mobile-only"><Link to="/login" onClick={() => setMenuOpen(false)}><button className="btn-entrar">Entrar</button></Link></li>
                            <li className="mobile-only"><Link to="/adocao" onClick={() => setMenuOpen(false)}><button className="btn-adotar">Quero adotar!</button></Link></li>
                        </>
                    )}
                    {logado && (
                        <li className="mobile-only">
                            <button className="btn-sair" onClick={sair}>Sair</button>
                        </li>
                    )}
                </ul>
            </div>
            <div className="navbar-actions">
                {!logado && (
                    <>
                        <Link to="/login">
                            <button className="btn-entrar">Entrar</button>
                        </Link>
                        <Link to="/adocao">
                            <button className="btn-adotar">Quero adotar!</button>
                        </Link>
                    </>
                )}
                {logado && (
                    <button className="btn-sair" onClick={sair}>Sair</button>
                )}
            </div>
            <button className="menu" onClick={() => setMenuOpen(!menuOpen)}>
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    )
}

export default Navbar