import { transformPost } from '../transformers';

// Функция получения списка всех пользователей
export const getPosts = () =>
    // Делаем GET-запрос на /users
    fetch('http://localhost:3005/posts').then(
        // ❌ Ошибка: здесь нужно вызвать loadedUsers.json(), а не просто вернуть функцию
        (loadedPosts) =>
            loadedPosts
                .json()
                .then(
                    (loadedPosts) =>
                        loadedPosts && loadedPosts.map(transformPost),
                ),
    );
