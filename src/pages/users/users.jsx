import { PrivateContent, H2 } from '../../components';
import { useServerRequest } from '../../hooks';
import {checkAccess} from '../../utils';
import styled from 'styled-components';
import { UserRow, TableRow } from './components';
import { useEffect, useState } from 'react';
import { ROLE } from '../../constanst';
import { useSelector } from 'react-redux';
import { selectUseRole } from '../../selectors';

const UsersContainer = ({ className }) => {
    const [users, setUsers] = useState([]);
    const [roles, setRoles] = useState([]);
    const [errorMessage, setErrorMessage] = useState(null);
    const [shouldUpdateUserList, setShouldUpdateUserList] = useState(false);
    const userRole = useSelector(selectUseRole);

    const requestServer = useServerRequest();

    useEffect(() => {
        if (! checkAccess([ROLE.ADMIN], userRole)){
            return;
        }
        Promise.all([
            requestServer('fetchUsers'),
            requestServer('fetchRoles'),
        ]).then(([usersRes, rolesRes]) => {
            if (usersRes.error || rolesRes.error) {
                setErrorMessage(usersRes.error || rolesRes.error);
                return;
            }
            setUsers(usersRes.res);
            setRoles(rolesRes.res);
        });

        requestServer('fetchRoles').then(({ rolesError, res }) => {
            if (rolesError) {
                return;
            }

            setRoles(res);
        });

        requestServer('fetchUsers');
    }, [requestServer, shouldUpdateUserList,userRole]);

    const onUserRemove = (userId) => {
        if (! checkAccess([ROLE.ADMIN], userRole)){
            return;
        }
        requestServer('removeUser', userId).then(() => {
            setShouldUpdateUserList(!shouldUpdateUserList);
        });
    };

    return (

            <PrivateContent access={[ROLE.ADMIN]} serverError={errorMessage}>
                <div className={className}>
                <H2>Пользователи</H2>
                <div>
                    <TableRow>
                        <div className="login-column">Логин</div>
                        <div className="registered-at-column">
                            Дата регистрации
                        </div>
                        <div className="role-column">Роль</div>
                    </TableRow>

                    {users.map(({ id, login, registeredAt, roleId }) => (
                        <UserRow
                            key={id}
                            id={id}
                            login={login}
                            registeredAt={registeredAt}
                            roleId={roleId}
                            roles={roles.filter(
                                ({ id: roleId }) => roleId !== ROLE.GUEST,
                            )}
                            onUserRemove={() => onUserRemove(id)}
                        />
                    ))}
                </div>
                </div>
            </PrivateContent>

    );
};

export const Users = styled(UsersContainer)`
    display: flex;
    align-items: center;
    flex-direction: column;
    width: 570px;
    margin: 0 auto;
    font-size: 18px;
    & .table-header {
        display: flex;
        justify-content: space-between;
    }
`;
