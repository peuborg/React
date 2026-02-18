import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../services/api";

function ClienteForm() {

    // Estados para armazenar os dados do cliente
    const [NomeCompleto, setNomeCompleto] = useState("");
    const [CPF, setCPF] = useState("");
    const [DataNascimento, setDataNascimento] = useState("");
    const [Telefone, setTelefone] = useState("");
    const [Email, setEmail] = useState("");

    const navigate = useNavigate();
    const { id } = useParams();
    
    useEffect(() => {
        if (id) {
            carregarCliente();
        }
    }, [])

    const carregarCliente = async () => {
        const resposta = await api.get(`/${id}`);
        setNomeCompleto(resposta.data.nomeCompleto);
        setCPF(resposta.data.cpf);
        setDataNascimento(resposta.data.dataNascimento);
        setTelefone(resposta.data.telefone);
        setEmail(resposta.data.email);        
    }

    const salvarCliente = async (e) => {
        e.preventDefault();

        if (id) {
            let clienteAlterar = {
                nomeCompleto: NomeCompleto,
                telefone: Telefone,
                email: Email,
                situacao: 1
            }
            await api.put(`/${id}`, clienteAlterar);
        } else {            
            let clienteInserir = {
                nomeCompleto: NomeCompleto,
                cpf: CPF,
                dataNascimento: DataNascimento,
                telefone: Telefone,
                email: Email,
                senha: "123456"
            }
            await api.post("/", clienteInserir);
        }
        navigate("/");
    }

  return (
    <div className="container card p-0 mt-5" style={{maxWidth: "500px"}}>
        
        <div className="card-header">
            <h5>{id ? "Editar Cliente" : "Cadastro de Cliente"}</h5>
        </div>

        <div className="card-body">
            <form>

                {/* Campo para o nome completo do cliente */}
                <div className="mb-3">
                    <label className="form-label">Nome Completo</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        value={NomeCompleto}
                        placeholder="Nome Completo"
                        onChange={(e) => setNomeCompleto(e.target.value)}
                        required
                    />
                </div>

                {/* Campo para o CPF e Data Nascimento */}
                <div className="row mb-3">
                    <div className="col-md-6">
                        <label className="form-label">CPF</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={CPF}
                            placeholder="CPF"
                            onChange={(e) => setCPF(e.target.value)}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Data de Nascimento</label>
                        <input 
                            type="date" 
                            className="form-control" 
                            value={DataNascimento}
                            onChange={(e) => setDataNascimento(e.target.value)}
                            required
                        />
                    </div>                    
                </div>

                {/* Campo para o Telefone e Email do cliente */}
                <div className="row mb-3">
                    <div className="col-md-6">
                        <label className="form-label">Telefone</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={Telefone}
                            placeholder="Telefone"
                            onChange={(e) => setTelefone(e.target.value)}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">E-mail</label>
                        <input 
                            type="mail" 
                            className="form-control" 
                            value={Email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>                    
                </div>

                <button type="submit" onClick={salvarCliente} className="btn btn-success">Salvar</button>
                <Link to={"/"} className="btn btn-warning ms-2">
                    Voltar
                </Link>
            </form>
        </div>
    </div>
  )
}

export default ClienteForm