// Импорт функции генерации даты регистрации
import { generateDate } from '../utils/generate-date';

// Функция добавления нового пользователя в json-server (db.json)
export const addUser = (login, password) =>
    // Отправляем POST-запрос на эндпоинт /users
    fetch('http://localhost:3005/users', {
        // Метод запроса
        method: 'POST',
        // Заголовки, указываем что отправляем JSON
        headers: {
            'Content-Type': 'application/json;charset=utf-8',
        },
        // Тело запроса: преобразуем объект в JSON-строку
        body: JSON.stringify({
            login: login, // Логин пользователя
            password: password, // Пароль
            registed_at: generateDate(), // Дата регистрации (генерируется)
            role_id: 2, // По умолчанию роль = "читатель"
        }),
    }).then((createdUser) => createdUser.json());
