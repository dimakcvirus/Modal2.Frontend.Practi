import { getUser } from '../api';
import { sessions } from '../sessions';

// Метод авторизации пользователя
export const authorize = async (authLogin, authPassword) => {
    // Получаем пользователя по логину
    const user = await getUser(authLogin);

    // Если пользователь не найден — возвращаем ошибку
    if (!user) {
        return {
            error: 'Такой пользователь не найдет',
            res: null,
        };
    }

    const { id, login, password, roleId } = user;

    // Если пароль не совпадает — возвращаем ошибку
    if (authPassword !== password) {
        return {
            error: 'Не верный пароль',
            res: null,
        };
    }

    // Если всё хорошо — создаём сессию для пользователя
    return {
        error: null,
        res: {
            id,
            login,
            roleId,
            session: sessions.create(user),
        },
    };
};
