import React, {useState} from 'react';

const Register = ({users, register}) => {
    const [login, setLogin] = useState('')
    const [name, setName] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()

        if (login.length < 3 || login.length > 16 || /[^a-z]/.test(login)) {
            setError('Login must contain 3 to 16 lowercase Latin letters')
        } else if (!name.trim() || name.length > 32) {
            setError('Name must contain 1 to 32 characters')
        } else if (users.some(user => user.login === login)) {
            setError('This login is already taken')
        } else {
            register(login, name.trim())
        }
    }

    return (
        <div className="register form-box">
            <div className="header">Register</div>
            <div className="body">
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <div className="name"><label htmlFor="login">Login</label></div>
                        <div className="value">
                            <input autoFocus id="login" name="login" value={login} onChange={event => {
                                setLogin(event.target.value)
                                setError('')
                            }}/>
                        </div>
                    </div>
                    <div className="field">
                        <div className="name"><label htmlFor="name">Name</label></div>
                        <div className="value">
                            <input id="name" name="name" value={name} onChange={event => {
                                setName(event.target.value)
                                setError('')
                            }}/>
                        </div>
                    </div>
                    {error && <div className="error" role="alert">{error}</div>}
                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
