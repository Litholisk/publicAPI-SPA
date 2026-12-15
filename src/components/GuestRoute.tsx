import {Navigate} from 'react-router-dom';
import type {ReactNode} from 'react';
import {useAuth} from '../hooks/useAuth';

interface GuestRouteProps {
    children: ReactNode;
}
function GuestRoute({children}: GuestRouteProps){
    const {isAuthenticated} = useAuth();

    if(isAuthenticated){
        return <Navigate to="/" replace />;
    }
    return<>{children}</>;
} 
export default GuestRoute;