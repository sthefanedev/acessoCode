
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

function Header({ favoritesCount }) {
  return (
    <header className="header">
      <div className="header-container">

        <Link to="/" className="header-logo">
          <span className="header-icon">&lt;/&gt;</span>
          <span>ACESSO CODE</span>
        </Link>

        <nav className="header-nav">
          <NavLink to="/" end>
            Início
          </NavLink>

          <NavLink to="/#cursos">
            Explorar cursos
          </NavLink>

          <NavLink to="/#categorias">
            Categorias
          </NavLink>

          <NavLink to="/trilhas">
            Trilhas de aprendizagem
          </NavLink>

          <NavLink to="/favoritos" className="favorites-nav-link">
            Favoritos
            <span className="favorites-badge">
              {favoritesCount}
            </span>
          </NavLink>

          <NavLink to="/#sobre">
            Sobre o projeto
          </NavLink>
        </nav>

        <Link to="/#cursos" className="header-cta">
          Encontrar meu curso
        </Link>

      </div>
    </header>
  );
}

export default Header;
