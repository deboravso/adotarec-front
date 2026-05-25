import "./Navbar.css"
import logo from "../../assets/logo-adotarec.jpg"
import { Link } from "react-router-dom"
import { useState } from "react"

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <img src={logo} alt="Logo AdotaRec" className="navbar-logo"/>
                <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
                    <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
                    <li><Link to="/adocao" onClick={() => setMenuOpen(false)}>Pets</Link></li>
                    <li><Link to="/adicionar" onClick={() => setMenuOpen(false)}>Adicionar Pet</Link></li>
                    <li className="mobile-only"><Link to="/login" onClick={() => setMenuOpen(false)}><button className="btn-entrar">Entrar</button></Link></li>
                    <li className="mobile-only"><Link to="/adocao" onClick={() => setMenuOpen(false)}><button className="btn-adotar">Quero adotar!</button></Link></li>
                </ul>
            </div>
            <div className="navbar-actions">
                <Link to="/login">
                    <button className="btn-entrar">Entrar</button>
                </Link>
                <Link to="/adocao">
                    <button className="btn-adotar">Quero adotar!</button>
                </Link>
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