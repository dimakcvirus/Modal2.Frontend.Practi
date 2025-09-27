import { generateDate } from '../utils/generate-date';

// Функция добавления нового пользователя в json-server (db.json)
export const addComment = (userId, postId, content) =>
    // Отправляем POST-запрос на эндпоинт /users
    fetch('http://localhost:3005/comments', {
        // Метод запроса
        method: 'POST',
        // Заголовки, указываем что отправляем JSON
        headers: {
            'Content-Type': 'application/json;charset=utf-8',
        },
        // Тело запроса: преобразуем объект в JSON-строку
        body: JSON.stringify({
            author_id: userId,
            post_id: postId,
            published_at: generateDate(),
            content,
        }),
    });
