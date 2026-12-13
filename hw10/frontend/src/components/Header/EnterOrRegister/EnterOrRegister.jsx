import React from 'react';
import {Link} from 'react-router-dom';

const EnterOrRegister = ({login, setLogin}) => {
    function logout() {
        localStorage.removeItem('jwt')
        localStorage.removeItem('login')
        setLogin(null)
    }

    return (
        <div className="enter-or-register-box">
            {login ? (
                <>
                    {login}{' '}
                    <Link to="/" onClick={logout}>Logout</Link>
                </>
            ) : (
                <>
                    <Link to="/enter">Enter</Link>{' '}
                    <Link to="/register">Register</Link>
                </>
            )}
        </div>
    )
}

export default EnterOrRegister;
