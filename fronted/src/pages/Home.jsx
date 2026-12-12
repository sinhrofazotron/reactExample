import { Link } from 'react-router-dom';
import CarouselSimply from '../components/CarouselSimply';
import { getToken } from '../api.js';
import '../css/Home.css'

export default function Home() {
    return(
        <div className="home">
         <h1>Сервис по бронированию автомобилей</h1>
        <p>Выбери авто на любой случай</p>
        <CarouselSimply/>
        <div className="cta">
            {getToken()
            ? <Link to="/booking" className="btn">Оформить заявку</Link>
            : <Link to="/login" className="btn"> Войти или зарегистрироваться</Link>}
        </div>
        </div>
    )
}