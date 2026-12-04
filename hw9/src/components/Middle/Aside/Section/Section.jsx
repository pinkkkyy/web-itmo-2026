import React from 'react';
import PageLink from '../../../PageLink';

const Section = ({post, openPost}) => {
    return (
        <section>
            <div className="header">
                {post.title}
            </div>
            <div className="body">
                {post.text}
            </div>
            <div className="footer">
                <PageLink to={`post-${post.id}`} onNavigate={() => openPost(post.id)}>View all</PageLink>
            </div>
        </section>
    );
};

export default Section;
