import React from 'react';
import PageLink from '../../PageLink';

const EnterOrRegister = ({user, setUser, setPage}) => {

    return (
        <div className="enter-or-register-box">
            {user
                ?
                <>
                    {user.name} ({user.login}) | <PageLink to="logout" onNavigate={() => setUser(null)}>Logout</PageLink>
                </>
                :
                <>
                    <PageLink to="enter" onNavigate={() => setPage('enter')}>Enter</PageLink>
                    {' | '}
                    <PageLink to="register" onNavigate={() => setPage('register')}>Register</PageLink>
                </>
            }
        </div>
    );
};

export default EnterOrRegister;
