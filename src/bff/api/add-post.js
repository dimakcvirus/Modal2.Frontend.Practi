import { generateDate } from '../utils/generate-date';

// Функция добавления нового пользователя в json-server (db.json)
export const addPost = ({ imageUrl, title, content }) =>
    // Отправляем POST-запрос на эндпоинт /users
    fetch('http://localhost:3005/posts', {
        // Метод запроса
        method: 'POST',
        // Заголовки, указываем что отправляем JSON
        headers: {
            'Content-Type': 'application/json;charset=utf-8',
        },
        // Тело запроса: преобразуем объект в JSON-строку
        body: JSON.stringify({
            image_url: imageUrl,
            published_at: generateDate(),
            title,
            content,
        }),
    }).then((createdPost) => createdPost.json());
