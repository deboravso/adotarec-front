import Navbar from '../../components/Navbar/Navbar'
import { Routes, Route, Link } from "react-router-dom"
import './style.css'
import heroImg from '../../assets/mulher-pet.jpeg'
import homemImg from '../../assets/homem-pet.jpeg'
import logoImg from '../../assets/logo-adotarec.jpg'

function Home() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={
          <main>
            {/* Hero */}
            <section className="hero">
              <div className="hero-text">
                <img src={logoImg} alt="AdotaRec" className="hero-logo-img" />
                  <p>
                    <span className="orange bold">Adotar</span> um animal é um ato de<br/>
                    <span className="orange bold">amor</span> que salva vidas. Muitos<br/>
                    animalzinhos esperam a chance de<br/>
                    ter um lar. Ao <span className="orange bold">adotar</span>, você ganha<br/>
                    um <span className="orange bold">amigo</span> fiel.
                  </p>
              </div>
              <div className="hero-image">
                <img src={heroImg} alt="Mulher com pet" />
              </div>
            </section> 
            
            {/* Cards */}
            <section className="cards">
              <div className="card">
                 <h2 className="card-title">Quer adotar um pet?</h2>
                 <p>Clique no botão abaixo e venha conhecer os bichinhos que estão disponíveis para adoção. Talvez o seu novo melhor amigo esteja te esperando.</p>
                 <Link to="/adocao"><button className="btn-card">Acesse</button></Link>
              </div>
              <div className="card">
                 <h2 className="card-title">Quer doar um pet?</h2>
                 <p>Clique aqui e coloque um animalzinho para adoção.</p>
                 <Link to="/login"><button className="btn-card">Acesse</button></Link>
              </div>
             </section>

             {/* Sobre */}
             <section className="sobre">
                  <div className="sobre-text">
                     <h2 className="sobre-title">SOBRE</h2>
                     <p>
                     O <span className="orange bold">AdotaRec</span> é uma plataforma que conecta animais que precisam de
                     um lar a pessoas dispostas a adotá-los com responsabilidade. <span className="blue-light bold">ONGs e
                     pessoas físicas</span> — chamadas de protetores — podem cadastrar pets para
                     adoção, ampliando as chances de cada animal encontrar uma família.
                     </p>
                     <p>
                       A plataforma busca facilitar o processo de adoção, promovendo maior
                       visibilidade para os animais e incentivando a adoção consciente por meio
                       da tecnologia, organização e acessibilidade.
                     </p>
                     <p>
                       O <span className="orange bold">AdotaRec</span> une <span className="blue-light bold">tecnologia</span> e empatia para ajudar mais animais a
                       encontrarem um lar seguro e amoroso.
                     </p>
                  </div>
                  <div className="sobre-image">
                     <img src={homemImg} alt="Homem com pet" />
                  </div>
             </section>
          </main>
        } />
      </Routes>
    </div>
  )
}
export default Home