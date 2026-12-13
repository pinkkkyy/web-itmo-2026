import React from 'react';
import {NavLink} from 'react-router-dom';

const Navigation = ({login}) => (
    <nav>
        <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/users">Users</NavLink></li>
            {login && <li><NavLink to="/write-post">Write Post</NavLink></li>}
            <li><NavLink to="/posts" end>Posts</NavLink></li>
        </ul>
    </nav>
)

export default Navigation;
