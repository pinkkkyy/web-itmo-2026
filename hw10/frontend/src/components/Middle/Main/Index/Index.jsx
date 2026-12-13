import React from 'react';
import Post from '../Post';

const Index = ({posts, error}) => {
    if (!posts) return <p>{error ? 'Could not load posts' : 'Loading posts...'}</p>
    if (posts.length === 0) return <p>No posts yet</p>

    return posts.map(post => <Post post={post} key={post.id} link/>)
}

export default Index;
