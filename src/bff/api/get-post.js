import { transformPost } from '../transformers';

// Функция поиска одного пользователя по логину
export const getPost = async (postId) =>
    fetch(`http://localhost:3005/posts/${postId}`)
        .then((res)=>{
            if(res.ok){
                return res
            }
         const error =
             res.status === 404
                ? 'Такая страница не существует'
                 : 'Что-то пошло не так. Попробуйте еще раз позднее'

                return Promise.reject(error)
        })
        .then(
            // ❌ Ошибка: здесь нужно вызвать loadedUsers.json(), а не просто вернуть функцию
            (loadedPost) => loadedPost.json(),
        )
        .then((loadedPost) => loadedPost && transformPost(loadedPost));
