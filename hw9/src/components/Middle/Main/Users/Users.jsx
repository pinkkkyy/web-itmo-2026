import React from 'react';

const Users = ({users}) => (
    <div className="users datatable">
        <div className="caption">Users</div>
        <table aria-label="Users">
            <thead>
                <tr>
                    <th scope="col">Id</th>
                    <th scope="col">Login</th>
                    <th scope="col">Name</th>
                </tr>
            </thead>
            <tbody>
                {users.map(user => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.login}</td>
                        <td>{user.name}</td>
                    </tr>
                ))}
                {users.length === 0 && <tr className="noData"><td colSpan="3">No data</td></tr>}
            </tbody>
        </table>
    </div>
);

export default Users;
