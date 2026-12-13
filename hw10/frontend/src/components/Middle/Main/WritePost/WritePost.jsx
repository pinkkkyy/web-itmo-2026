import React, {useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

const WritePost = ({onCreated}) => {
    const [error, setError] = useState('')
    const [pending, setPending] = useState(false)
    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        const title = form.get('title').trim()
        const text = form.get('text')

        if (!title || !text.trim()) {
            setError('Title and text cannot be empty')
            return
        }
        if (title.length > 60 || text.length > 65000) {
            setError('Title or text is too long')
            return
        }

        setPending(true)
        setError('')
        try {
            await axios.post('/api/posts', {title, text}, {
                headers: {Authorization: `Bearer ${localStorage.getItem('jwt')}`}
            })
            onCreated()
            navigate('/')
        } catch (error) {
            const message = error.response?.data
            setError(typeof message === 'string' ? message : 'Could not publish the post')
        } finally {
            setPending(false)
        }
    }

    return (
        <div className="form">
            <div className="header">Write Post</div>
            <div className="body">
                <form onSubmit={handleSubmit} onChange={() => setError('')}>
                    <div className="field">
                        <div className="name"><label htmlFor="title">Title</label></div>
                        <div className="value"><input autoFocus id="title" name="title"/></div>
                    </div>
                    <div className="field">
                        <div className="name"><label htmlFor="text">Text</label></div>
                        <div className="value"><textarea id="text" name="text"/></div>
                    </div>
                    {error && <div className="error" role="alert">{error}</div>}
                    <div className="button-field">
                        <input type="submit" value="Write" disabled={pending}/>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default WritePost;
