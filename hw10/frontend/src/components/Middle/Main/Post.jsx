import React from 'react';
import {Link} from 'react-router-dom';

const Post = ({post, link}) => (
    <article>
        <h2 className="title">
            {link ? <Link to={`/posts/${post.id}`}>{post.title}</Link> : post.title}
        </h2>
        <div className="information">
            By {post.user.login} · <time dateTime={post.creationTime}>
                {new Date(post.creationTime).toLocaleString()}
            </time>
        </div>
        <div className="body post-text">{post.text}</div>
    </article>
)

export default Post;
