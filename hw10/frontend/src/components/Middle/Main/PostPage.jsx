import React from 'react';
import {Navigate, useParams} from 'react-router-dom';
import Post from './Post';

const PostPage = ({posts, error}) => {
    const {id} = useParams()
    if (!/^\d+$/.test(id)) return <Navigate to="/404" replace/>
    if (!posts) return <p>{error ? 'Could not load post' : 'Loading post...'}</p>

    const post = posts.find(post => String(post.id) === id)
    return post ? <Post post={post}/> : <Navigate to="/404" replace/>
}

export default PostPage;
