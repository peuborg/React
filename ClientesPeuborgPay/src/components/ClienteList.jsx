import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import api from "../services/api"

function ClienteList() {

  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    carregarClientes();
  }, [])

  const carregarClientes = async () => {
    const resposta = await api.get("/")
    setClientes(resposta.data)
  }

  return (
    <div className="container card p-0 mt-5">
      <div class="card">
        <div class="card-header">
          <h4>Listagem de Clientes</h4>
        </div>
        <div class="card-body">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>CPF</th>
                <th>Nome</th>
                <th>Data de Nascimento</th>
                <th>Telefone</th>
                <th>E-mail</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map(cliente => (
                <tr key={cliente.id}>
                  <td>{cliente.id}</td>
                  <td>{cliente.cpf}</td>
                  <td>{cliente.nomeCompleto}</td>
                  <td>{cliente.dataNascimento}</td>
                  <td>{cliente.telefone}</td>
                  <td>{cliente.email}</td>
                  <td>
                    <Link to={`/alteracao/${cliente.id}`} className="btn btn-primary btn-sm me-2">Editar</Link>
                    <Link to={`/exclusao/${cliente.id}`} className="btn btn-sm btn-danger me-2">Excluir</Link>
                  </td>
                </tr>
              ))}
              </tbody>
          </table>
        </div>
    </div>
    </div>
  )
}

export default ClienteList