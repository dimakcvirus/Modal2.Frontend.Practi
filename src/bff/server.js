import {
    authorize,
    fetchRoles,
    fetchUsers,
    logout,
    register,
    updateUserRole,
    removeUser,
} from './operations';
//import { createSession } from 'react-router';

// Объект server, внутри бизнес-логика
export const server = {
    authorize,
    logout,
    register,
    fetchUsers,
    fetchRoles,
    updateUserRole,
    removeUser,
};
