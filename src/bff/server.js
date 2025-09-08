// Импорт функции получения пользователя по логину
import { getUser } from './get-user';
// Импорт функции добавления нового пользователя
import { addUser } from './add-user';
// ❌ Ошибка: импортируется createSession из 'react-router', а не из своего кода
import { sessions } from './sessions';
//import { createSession } from 'react-router';

// Объект server, внутри бизнес-логика
export const server = {
    async logout(session) {
        session.remove();
    },
    // Метод авторизации пользователя
    async authorize(authLogin, authPassword) {
        // Получаем пользователя по логину
        const user = await getUser(authLogin);

        // Если пользователь не найден — возвращаем ошибку
        if (!user) {
            return {
                error: 'Такой пользователь не найдет',
                res: null,
            };
        }

        // Если пароль не совпадает — возвращаем ошибку
        if (authPassword !== user.password) {
            return {
                error: 'Не верный пароль',
                res: null,
            };
        }

        // Если всё хорошо — создаём сессию для пользователя
        return {
            error: null,
            res: {
                id: user.id,
                login: user.login,
                roleId: user.role_id,
                session: sessions.create(user),
            },
        };
    },

    // Метод регистрации пользователя
    async register(regLogin, regPassword) {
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
    },
};
