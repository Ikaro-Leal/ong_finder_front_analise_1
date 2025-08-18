import { Link } from "react-router-dom";
import logo from '../../assets/icons/white-Logotipo.svg';
import hamburgerMenu from '../../assets/icons/white-menu-hamburger.svg';
import './Header.css';


const Header = () => {

    return (
        <header className="header container">
            <div className="header-logo-image">
                <Link to="/">
                    <img src={logo} alt="LogoTipo" className="logo-image"/>
                </Link>
            </div>

            <nav className="nav-menu">
                <input
                    type="checkbox"
                    name="menu-control"
                    id="menu-control"
                    className="menu-control"
                />
                <ul className="menu">
                    <li className="menu-option">
                        <Link to="">Início</Link>
                    </li>
                    <li className="menu-option">
                        <Link to="">Sobre</Link>
                    </li>
                    <li className="menu-option">
                        <Link to="">ONGs</Link>
                    </li>
                    <li className="menu-option">
                        <Link to="">Fale Conosco</Link>
                    </li>
                </ul>
                <label htmlFor="menu-control" className="menu-hamburger">
                    <img src={hamburgerMenu} alt="Icone de menu hamburger" className="hamburger-icon" />
                </label>
            </nav>

            <div className="container-btn">
                <button className="btn-login btn-header">
                    <Link to="">Entrar</Link>
                </button>
            </div>
        </header>
    );
}

export default Header;
