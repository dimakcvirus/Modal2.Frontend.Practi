import { transformPost } from '../transformers';

// Функция получения списка всех пользователей
export const getPosts = (page, limit) =>
    // Делаем GET-запрос на /users
    fetch(`http://localhost:3005/posts?_page=${page}&_limit=${limit}`)
        .then((loadedPosts) =>
            Promise.all([
                loadedPosts.json(),
                loadedPosts.headers.get('Link')]),
        )
        .then(([loadedPosts,links]) => ({
            posts:loadedPosts && loadedPosts.map(transformPost),
            links,
        }));
