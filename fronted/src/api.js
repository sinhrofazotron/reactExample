
//единый клиент для запросов
 const API = 'http://localhost:5000/api';

 // токен для текущей сессии
 export const getToken = () => localStorage.getItem('token');
 //роль текущего пользователя
 export const getRole = () => localStorage.getItem('role');

 export async function api(path, method = 'GET', body) {
    const res = await fetch(API + path, {
        method,
        headers:{
         'Content-Type' : 'application/json',
         Authorization: getToken() ? 'Bearer ' + getToken() : undefined,
        },
        body: body ? JSON.stringify(body) : undefined,
    } );

    const data = await res.json();
    if(!res.ok) throw new Error(data.message || 'Ошибка сервера');
    return data;
 }