import styled from 'styled-components';
import { Icon } from '../../../../components';




const  specialPanelContainer = ({className,publishedAt, editButton}) => {
return(
    <div className={className}>
        <div className='published-at'>
            <Icon
                id='fa-calendar-days'
                margin=' 0 10px 0 0'
                onClick={() => {
                }}
            />
            {publishedAt}
        </div>
        <div className='buttons'>
            {editButton}
            <Icon id='fa-trash' onClick={() => {
            }} />
        </div>
    </div>
)
}



export const SpecialPanel = styled(specialPanelContainer)`
display: flex;
    justify-content: space-between;
    margin: ${({margin})=>margin};
    & .published-at {
        display: flex;
        align-items: center;
        font-size: 19px;
    }
    & .buttons {
        display: flex;
    }
`
