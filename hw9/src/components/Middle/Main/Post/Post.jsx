import React from 'react';
import PageLink from '../../../PageLink';

const Post = ({post, author, commentCount, openPost}) => (
    <article>
        <h2 className="title">
            {openPost
                ? <PageLink to={`post-${post.id}`} onNavigate={() => openPost(post.id)}>{post.title}</PageLink>
                : post.title}
        </h2>
        {author && <div className="information">By {author.name} ({author.login})</div>}
        <div className="body post-text">{post.text}</div>
        <div className="footer">
            <div className="right">Comments: {commentCount}</div>
        </div>
    </article>
);

export default Post;
