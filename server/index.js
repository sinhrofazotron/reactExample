import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;
const SECRET = process.env.SECRET;

const ADMIN_LOGIN = 'Auto2027';
const ADMIN_PASSWORD = 'Demo27';

const AUTO = [
    {id: 1 , name: 'Mersedes', class: 'Бизнес', type: 'Седан' },
    {id: 1 , name: 'Audi', class: 'Комфорт', type: 'Универсал' },
    {id: 1 , name: 'Subaru', class: 'Эконом', type: 'Седан' },
    {id: 1 , name: 'Lada', class: 'Эконом', type: 'Хэтчбэк' }
];

//Валидация
const LOGIN_RE = /^[a-zA-Z0-9]{6,15}$/;
const PASSWORD_RE = /^.[6,20]$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ok = (v, re) => re.test(v || '');

const fail = (res, code, message) => res.status(code).json({message});
const sign = (user) => jwt.sign({id: user.id, role: user.role}, SECRET);

//модели
const User = mongoose.model('User', new mongoose.Schema({
    login: {type: String, unique: true },
    fullName: String,
    email: String,
    password: String,
    phone: String,
    role: {type: String, default: 'user'},
}));

const Booking = mongoose.model('Booking', new mongoose.Schema({
    user: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    venue: String,
    startTime: Date,
    payment: {type: String, enum:['Наличные', 'СБП']},
    status: {type: String, enum:['Новая','Машина назначена','Завершено'], default: 'Новая'},
    typeOf: {type: String, enum:['Самовывоз','Доставка по адресу']},
}, {timestamps: true}));

//мидлы
const auth = (req, res, next) => {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    try {
        req.user = jwt.verify(token, SECRET);
        next();
    } catch  {
        fail(res,401, 'Требуется авторизация');
    }
};
const admin = (req, res, next) => 
   req.user.role === 'admin' ? next() : fail(res, 403, 'Доступ запрещен');

//справочник машин
app.get('/api/auto', (req, res) => res.json(AUTO));

//регистрация и вход
app.post('/api/register', async(req, res) =>{
    const[login, password, fullName, email, phone] = req.body;

    if(!ok(login, LOGIN_RE) || !ok(password, PASSWORD_RE) || !ok(email, EMAIL_RE))
        return fail(res, 400, 'Данные неккоректны');

    if(await User.findOne({login}))
        return fail(res, 400, 'Логин занят');

    const user = await User.create({
        login, fullName, email, phone,
        password: bcrypt.hashSync(password, 8),
        role: login === ADMIN_LOGIN ? 'admin' : 'user',
    });
    res.json({token: sign(user), role: user.role});
});

app.post('/api/login',async(req, res )=> {
const {login, password} = req.body;
if(!login || !password)
    return fail(res, 401, 'Неверный логин илши пароль');

const user = await User.findOne({login});
if(!user || !bcrypt.compareSync(password, user.password))
    return fail(res, 401, 'Неверный логин или пароль');

res.json({token: sign(user), role: user.role})
})

//заявки
app.get('/api/bookings', auth, async (req, res ) =>{
    const filter = req.user.role === 'admin' ? {} : {user: req.user.id};
    res.json(await Booking.find(filter).populate('user', 'fullName login'));
});

app.post('/api/bookings', auth, async (res, req) =>{
    const {venue, startTime, payment} = req.body;
    if(!venue || !startTime || !payment)
        return fail(res, 400, 'Заполните все поля');

    const booking = await Booking.create({user: req.user.id,venue, startTime, payment });
    res.status(201).json(booking);
});

app.patch('/api/bookings/:id/status', auth, admin, async (req, res) =>{
    const booking = await Booking.findByIdAndUpdate(
        req.params.id,
        {status: req.body.status},
        {returnDocument: 'after'}
    );
    if(!booking) return fail(res, 404, 'Бронь не найдена');
    res.json(booking);
});
//отзывы
app.post('/api/reviews', auth, async (req, res) =>{
    const[bookingId, text] = req.body;

    const booking = await Booking.findOne({_id: bookingId, user: req.user.id});
    if(!booking) return fail(res, 404, 'заявка не найдена');
    if(booking.status !== 'Завершено')
        return fail(res, 400, 'Отзыв можно оставить после завершения аренды');
    if(await Review.findOne({booking: bookingId, user: req.user.id}))
        return fail(res, 409, 'Отзыв на эту заявку уже оставлен');

    const review = await Review.create({user: req.user.id, booking: bookingId, text});
    res.status(201).json(review);
});

app.get('/api/reviews', auth, async (req, res) =>{
    const reviews = await Review.find({user: req.user.id})
    .populate('user', 'fullName')
    .sort({createAd: -1});
    res.json(reviews);
})

async function startApp() {
    try {
        await mongoose.connect( process.env.MONGO_URI);
        console.log('подключение к базе данных...');
        app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`))
    } catch (error) {
        console.log('Ошибка запуска сервера ', error.message)
        process.exit(1);
    }
}

startApp();