import styled from 'styled-components';
import { Icon, Button } from '../../../../components';
import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ROLE } from '../../../../bff/constanst';
import {
    selectUseRole,
    selectUserLogin,
    selectUserSession,
} from '../../../../selectors';
import { logout } from '../../../../actions';

const RightAligned = styled.div`
    display: flex;
    justify-content: flex-end;
    align-items: center;
`;
const UserName = styled.div`
    font-size: 18px;
    font-weight: bold;
`;

const StyledIcon = styled.div`
    &:hover {
        cursor: pointer;
    }
`;

const ControlPanelContainer = ({ className }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const roleId = useSelector(selectUseRole);
    const login = useSelector(selectUserLogin);
    const session = useSelector(selectUserSession);
    console.log('roleId:', roleId, 'GUEST:', ROLE.GUEST);
    return (
        <div className={className}>
            <RightAligned>
                {roleId === ROLE.GUEST ? (
                    <Button>
                        <Link to="login">Войти</Link>
                    </Button>
                ) : (
                    <>
                        <UserName>{login}</UserName>
                        <StyledIcon>
                            <Icon
                                id="fa-sign-out"
                                margin="0 0 0 10px"
                                onClick={() => dispatch(logout(session))}
                            />
                        </StyledIcon>
                    </>
                )}
            </RightAligned>
            <RightAligned>
                <StyledIcon onClick={() => navigate(-1)}>
                    <Icon id="fa-backward" margin="10px 0 0 0" />
                </StyledIcon>
                <Link to="/post">
                    <Icon id="fa-file" margin="10px 0 0 10px" />
                </Link>
                <Link to="/users">
                    <Icon id="fa-users" margin="10px 0 0 10px" />
                </Link>
            </RightAligned>
        </div>
    );
};

export const ControlPanel = styled(ControlPanelContainer)``;
