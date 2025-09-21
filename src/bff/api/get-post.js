import { transformPost } from '../transformers';

// Функция поиска одного пользователя по логину
export const getPost = async (postId) =>
    fetch(`http://localhost:3005/posts/${postId}`)
        .then(
            // ❌ Ошибка: здесь нужно вызвать loadedUsers.json(), а не просто вернуть функцию
            (loadedPost) => loadedPost.json(),
        )
        .then((loadedPost) => loadedPost && transformPost(loadedPost));
