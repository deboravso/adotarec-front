import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './index.css'

import Home from './pages/Home'
import Adocao from './pages/Adocao'
import AdicionarPet from './pages/AdicionarPet'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Recuperar from './pages/Recuperar'
import CadastroONG from './pages/CadastroONG'
import CadastroProtetor from './pages/CadastroProtetor'
import PetsAdicionados from './pages/PetsAdicionados'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/adocao" element={<Adocao />} />

        <Route path="/adicionar" element={<AdicionarPet />} />

        <Route path="/login" element={<Login />} />

        <Route path="/cadastro" element={<Cadastro />} />
        
        <Route path="/recuperar" element={<Recuperar />} />

        <Route path="/cadastro/ong" element={<CadastroONG />} />

        <Route path="/cadastro/protetor" element={<CadastroProtetor />} />

        <Route path="/pets-adicionados" element={<PetsAdicionados />} />

      </Routes>

    </BrowserRouter>

  </StrictMode>
)