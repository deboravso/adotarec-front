import Navbar from "../../components/Navbar/Navbar"
import CardRecuperar from "../../components/CardRecuperar/CardRecuperar"
import "./style.css"

function Recuperar() {
  return (
    <div>
      <Navbar />

      <main className="recuperar-page">

        <section className="recuperar-section">

          <CardRecuperar />

        </section>

      </main>
    </div>
  )
}

export default Recuperar