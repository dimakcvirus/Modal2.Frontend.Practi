import { useDispatch } from 'react-redux';
import { Icon } from '../../../../components';
import { useNavigate } from 'react-router';
import { CLOSE_MODAL, openModal, removePostAsync } from '../../../../actions';
import { useServerRequest } from '../../../../hooks';
import styled from 'styled-components';

const specialPanelContainer = ({ className, id, publishedAt, editButton }) => {
    console.log(publishedAt);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const requestServer = useServerRequest();
    const onPostRemove = (id) => {
        dispatch(
            openModal({
                text: 'Удалить статью ?',
                onConfirm: () => {
                    dispatch(removePostAsync(requestServer, id)).then(() =>
                        navigate('/'),
                    );
                    dispatch(CLOSE_MODAL);
                },
                onCancel: () => dispatch(CLOSE_MODAL),
            }),
        );
    };

    return (
        <div className={className}>
            <div className="published-at">
                {publishedAt && (
                    <Icon
                        inactive={true}
                        id="fa-calendar-days"
                        margin="0 7px 0 0"
                    />
                )}
                {publishedAt}
            </div>
            <div className="buttons">
                {editButton}
                {publishedAt && (
                    <Icon
                        id="fa-trash"
                        margin="0 7px 0 0"
                        onClick={() => onPostRemove(id)}
                    />
                )}
            </div>
        </div>
    );
};

export const SpecialPanel = styled(specialPanelContainer)`
    display: flex;
    justify-content: space-between;
    margin: ${({ margin }) => margin};

    & .published-at {
        display: flex;
        align-items: center;
        font-size: 19px;
    }

    & .buttons {
        display: flex;
    }
`;
