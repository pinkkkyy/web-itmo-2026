import React from 'react';
import Post from '../Post/Post';

const Index = ({posts, comments, users, openPost}) => {
    return (
        <>
            {posts.map(post => (
                <Post key={post.id} post={post} author={users.find(user => user.id === post.userId)}
                      commentCount={comments.filter(comment => comment.postId === post.id).length}
                      openPost={openPost}/>
            ))}
        </>
    );
};

export default Index;
