import { transformUser } from '../transformers';

// Функция поиска одного пользователя по логину
export const getUser = async (loginToFind) =>
    fetch(`http://localhost:3005/users/?login=${loginToFind}`)
        .then(
            // ❌ Ошибка: здесь нужно вызвать loadedUsers.json(), а не просто вернуть функцию
            (loadedUser) => loadedUser.json(),
        )
        .then(([loadedUser]) => loadedUser && transformUser(loadedUser));
