import Navbar from "../../components/Navbar/Navbar"

import CardLogin from "../../components/CardLogin/CardLogin"

import "./style.css"

function Login() {

  return (

    <div className="login-page">

      <Navbar />

      <main className="login-section">

        <CardLogin />

      </main>

    </div>

  )

}

export default Login