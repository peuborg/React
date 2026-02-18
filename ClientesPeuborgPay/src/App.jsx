import { BrowserRouter,Route, Routes } from "react-router-dom"
import Menu from "./components/MenuTopo"
import ClienteList from "./components/ClienteList"
import ClienteForm from "./components/ClienteForm"

function App() {

  return (
    <BrowserRouter>
      <Menu />
      <div className="container mt-3">
        <Routes>
            <Route path="/" element={<ClienteList />} />
            <Route path="/cadastro" element={<ClienteForm />} />
            <Route path="/alteracao/:id" element={<ClienteForm />} />
        </Routes>
      </div>
      
    </BrowserRouter>
  )
}

export default App
