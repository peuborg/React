import { Link } from 'react-router-dom';

function Menu() {
  return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-secondary">
            <div className="container">
                <Link className="navbar-brand" to="/">Listagem de Clientes</Link>
                <div className="navbar-nav">
                    <Link className="nav-link" to="/">Clientes</Link>
                    <Link className="nav-link" to="/cadastro">Adicionar Cliente</Link>
                </div>
            </div>
        </nav>
  )
}

export default Menu