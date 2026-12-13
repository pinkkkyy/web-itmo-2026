import React, {useEffect, useState} from 'react';
import {Navigate} from 'react-router-dom';
import axios from 'axios';

const Users = () => {
    const [users, setUsers] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        const controller = new AbortController()
        axios.get('/api/users', {
            headers: {Authorization: `Bearer ${localStorage.getItem('jwt')}`},
            signal: controller.signal
        }).then(({data}) => setUsers(data)).catch(error => {
            if (!controller.signal.aborted) setError(error.response?.status || 500)
        })
        return () => controller.abort()
    }, [])

    if (error === 401) return <Navigate to="/enter" replace/>
    if (!users) return <p>{error ? 'Could not load users' : 'Loading users...'}</p>

    return (
        <div className="users datatable">
            <div className="caption">Users</div>
            <table aria-label="Users">
                <thead>
                    <tr>
                        <th scope="col">Id</th>
                        <th scope="col">Login</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.login}</td>
                        </tr>
                    ))}
                    {users.length === 0 && <tr className="noData"><td colSpan="2">No data</td></tr>}
                </tbody>
            </table>
        </div>
    )
}

export default Users;
