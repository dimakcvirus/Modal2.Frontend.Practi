import { transformUser } from '../transformers';

// Функция получения списка всех пользователей
export const getUsers = () =>
    // Делаем GET-запрос на /users
    fetch('http://localhost:3005/users').then(
        // ❌ Ошибка: здесь нужно вызвать loadedUsers.json(), а не просто вернуть функцию
        (loadedUsers) =>
            loadedUsers
                .json()
                .then(
                    (loadedUser) => loadedUser && loadedUser.map(transformUser),
                ),
    );
