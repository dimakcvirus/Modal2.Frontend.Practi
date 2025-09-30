import { useSelector} from'react-redux'
import {Error} from '../error/error.jsx';
import {selectUseRole} from '../../selectors';
import {checkAccess} from '../../utils';
import { ERROR } from '../../constanst';

export const PrivateContent = ({ children,access, serverError=null }) => {
    const useRole = useSelector(selectUseRole)

    const accessError = checkAccess(access, useRole) ? null : ERROR.ACCESS_DENIED;
    const error = serverError || accessError

    return  error ? <Error error={error}/> : (children);

}
