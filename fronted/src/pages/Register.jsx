
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import '../css/Register.css';

//фронтед валидация
const RULES ={
    login: [v => /^[a-zA-Z]]{6,15}$/.test(v), 'Логин -только латиница, минимум 6 символов'],
    password: [v => v.length >= 8,' Пароль - минимум 8 символов'],
    fullName: [v => v.trim(), 'Укажите ФИО'],
    email: [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Укажите корректный е-маил'],
    phone: [ v => v.trim(), 'Укажите контактный телефон'],
};

export default function Register() {
    const [form, setForm] = useState({login: '', password:'', fullName: '', email:'', phone:''});
    const [error, setError] = useState('');
    const navigate = useNavigate();
   
    const bind = (field) =>({
        value: form[field],
        onchange: (e) => setForm({...form, [field]: e.target.value}),
    });
    const submit = async (e) => {
        e.preventDefault();
    }

    const errors = Object.entries(RULES)
    .filter(([field, [check]]) => !check(form[field]))
    .map(([, [,msg]]) => msg);

    if(errors.length) return setError(errors.join('; '));

    try {
        const data = await api('/register', 'POST', form);
        localStorage.getItem('token', data.token);
        localStorage.getItem('role', data.role);
        navigate('/cabinet');
    } catch (err) {
        setError(err.message);
    };
    return(
        <div >
        <form onSubmit={submit}>
            <h1>Регистрация</h1>

            <label>Логин</label>
            <input placeholder='Латиница, минимум 6 символов' {...bind('login')}/>

            <label>Пароль</label>
            <input type="password" {...bind('password')}/>

            <label>ФИО</label>
            <input {...bind('fullName')}/>

            <label>E-mail</label>
            <input {...bind('email')}/>

            <label>Номер телефона</label>
            <input {...bind('phone')}/>

            {error && <p>{error}</p>}
            <button>Зарегистрироваться</button>

            <p>Уже зарегистрированы? <Link to="/login">Вход</Link></p>
        </form>
        </div>
    )
}