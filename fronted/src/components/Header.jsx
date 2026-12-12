
import '../css/Header.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { getToken, getRole} from '../api.js';

export default function Header() {
  const navigate = useNavigate();
    const logout = () => {
        localStorage.clear();
        navigate('/login');
    }

    return(
        <header className="header">
          <NavLink to="/" classNmae="logo">АвтоЗаказ</NavLink>

        <nav>
            <NavLink to="/">Главная</NavLink>
            {getToken() && (
                <>
                <NavLink to="/cabinet">Личный кабинет</NavLink>
                <NavLink to="/booking">Оформить заявку</NavLink>
                {getRole() === 'admin' && <NavLink to="/admin">Админ панель</NavLink>}
                </>
            )}
        </nav>
        {getToken() 
        ? <button onClick={logout}>Выйти</button>
        : <NavLink to="/login" className="auth-link">Вход\Регистрация</NavLink>}
        </header>
    )
}