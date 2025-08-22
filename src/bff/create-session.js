// Импорт функции удаления комментария
import { removeComment } from './session';
// Импорт ролей
import { ROLE } from './constanst';

// Функция для создания объекта "сессия" в зависимости от роли
export const createSesion = (roleId) => {
    // Базовый объект сессии
    const session = {
        // Метод выхода (logout) очищает все свойства объекта session
        logout() {
            Object.keys(session).forEach((key) => {
                delete session[key];
            });
        },
    };

    // Определяем права в зависимости от роли
    switch (roleId) {
        // Если админ
        case ROLE.ADMIN: {
            // Добавляем возможность удалять комментарии
            session.removeComment = removeComment;
            break;
        }
        // Если модератор
        case ROLE.MODERATOR: {
            // Тоже может удалять комментарии
            session.removeComment = removeComment;
            break;
        }
        // Если читатель
        case ROLE.READER: {
            // У него нет дополнительных прав
            break;
        }
        // Если роль не известна — просто возвращаем базовую сессию
        default:
            return session;
    }
};
