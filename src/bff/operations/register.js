import { addUser, getUser } from '../api';
import { sessions } from '../sessions';

// Метод регистрации пользователя
export const register = async (regLogin, regPassword) => {
    // Проверяем, существует ли пользователь с таким логином
    const existedUser = await getUser(regLogin);
    if (existedUser) {
        // Если логин занят — возвращаем ошибку
        return {
            error: 'Такой логин уже занят',
            res: null,
        };
    }

    // Если логин свободен — добавляем нового пользователя
    const user = await addUser(regLogin, regPassword);

    // ❌ Тут ошибка: user всегда undefined, нужно взять только что созданного
    return {
        error: null,
        res: {
            id: user.id,
            login: user.login,
            roleId: user.role_id,
            session: sessions.create(user),
        },
    };
};
