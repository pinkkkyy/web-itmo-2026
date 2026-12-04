import React from 'react';
import PageLink from '../PageLink';

const Footer = ({userCount, postCount, setPage}) => {
    return (
        <footer>
            <PageLink to="index" onNavigate={() => setPage('index')}>Codehorses</PageLink> 2099 by Mike Mirzayanov
            <div>Users: {userCount} | Posts: {postCount}</div>
        </footer>
    );
};

export default Footer;
