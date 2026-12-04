import React, {useState} from 'react';
import Post from './Post';

const PostPage = ({post, comments, users, user, createComment}) => {
    const [text, setText] = useState('')
    const [error, setError] = useState('')

    if (!post) {
        return <p>Post not found</p>
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        if (!text.trim()) {
            setError('Comment cannot be empty')
            return
        }
        createComment(text.trim())
        setText('')
    }

    return (
        <>
            <Post post={post} author={users.find(user => user.id === post.userId)} commentCount={comments.length}/>
            <section className="comments">
                <h3>Comments</h3>
                {comments.map(comment => {
                    const author = users.find(user => user.id === comment.userId)
                    return (
                        <div className="comment" key={comment.id}>
                            <strong>{author ? `${author.name} (${author.login})` : 'Unknown user'}</strong>
                            <p className="post-text">{comment.text}</p>
                        </div>
                    )
                })}
                {user && (
                    <form className="form comment-form" onSubmit={handleSubmit}>
                        <div className="field">
                            <label htmlFor="comment">Comment</label>
                            <textarea id="comment" name="comment" value={text} onChange={event => {
                                setText(event.target.value)
                                setError('')
                            }}/>
                        </div>
                        {error && <div className="error" role="alert">{error}</div>}
                        <div className="button-field">
                            <input type="submit" value="Add comment"/>
                        </div>
                    </form>
                )}
            </section>
        </>
    );
};

export default PostPage;
