import React from 'react';
import PageLink from '../../PageLink';

const Navigation = ({user, setPage}) => {
    return (
        <nav>
            <ul>
                <li><PageLink to="index" onNavigate={() => setPage('index')}>Home</PageLink></li>
                <li><PageLink to="users" onNavigate={() => setPage('users')}>Users</PageLink></li>
                {user && (
                    <li>
                        <PageLink to="writePost" onNavigate={() => setPage('writePost')}>Write Post</PageLink>
                    </li>
                )}
                <li><PageLink to="index" onNavigate={() => setPage('index')}>Posts</PageLink></li>
            </ul>
        </nav>
    );
};

export default Navigation;
