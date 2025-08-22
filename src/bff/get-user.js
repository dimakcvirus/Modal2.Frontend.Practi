// Импорт функции получения всех пользователей
import { getUsers } from './get-users';

// Функция поиска одного пользователя по логину
export const getUser = async (loginToFind) => {
    // Загружаем всех пользователей
    const users = await getUsers();
    // Ищем того, у кого login совпадает с переданным
    return users.find(({ login }) => login === loginToFind);
};
