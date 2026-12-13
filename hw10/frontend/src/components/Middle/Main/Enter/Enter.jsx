import React, {useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

const Enter = ({setLogin, register = false}) => {
    const [error, setError] = useState('')
    const [pending, setPending] = useState(false)
    const navigate = useNavigate()
    const action = register ? 'Register' : 'Enter'

    async function handleSubmit(event) {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        const login = form.get('login')
        const password = form.get('password')
        if (!/^[a-z]{2,30}$/.test(login)) {
            setError('Login must contain 2 to 30 lowercase Latin letters')
            return
        }
        if (!password || password.length > 60) {
            setError('Password must contain 1 to 60 characters')
            return
        }

        setPending(true)
        setError('')
        try {
            const {data: jwt} = await axios.post(register ? '/api/users' : '/api/jwt', {login, password})
            localStorage.setItem('jwt', jwt)
            setLogin(login)
            navigate('/', {replace: true})
        } catch (error) {
            const message = error.response?.data
            setError(typeof message === 'string' ? message : `Could not ${register ? 'register' : 'sign in'}`)
        } finally {
            setPending(false)
        }
    }

    return (
        <div className={`${register ? 'register' : 'enter'} form-box`}>
            <div className="header">{action}</div>
            <div className="body">
                <form onSubmit={handleSubmit} onChange={() => setError('')}>
                    <div className="field">
                        <div className="name"><label htmlFor="login">Login</label></div>
                        <div className="value">
                            <input autoFocus id="login" name="login" autoComplete="username"/>
                        </div>
                    </div>
                    <div className="field">
                        <div className="name"><label htmlFor="password">Password</label></div>
                        <div className="value">
                            <input id="password" name="password" type="password"
                                   autoComplete={register ? 'new-password' : 'current-password'}/>
                        </div>
                    </div>
                    {error && <div className="error" role="alert">{error}</div>}
                    <div className="button-field">
                        <input type="submit" value={action} disabled={pending}/>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Enter;
