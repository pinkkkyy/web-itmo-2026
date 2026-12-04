import React from 'react';

const PageLink = ({to, onNavigate, children}) => (
    <a href={`#${to}`} onClick={event => {
        event.preventDefault()
        onNavigate()
    }}>{children}</a>
);

export default PageLink;
