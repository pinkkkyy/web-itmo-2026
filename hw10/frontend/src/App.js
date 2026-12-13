import './App.css';
import React, {useEffect, useState} from 'react';
import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import axios from 'axios';
import Application from './Application';
import Enter from './components/Middle/Main/Enter/Enter';
import Index from './components/Middle/Main/Index/Index';
import Users from './components/Middle/Main/Users';
import PostPage from './components/Middle/Main/PostPage';
import WritePost from './components/Middle/Main/WritePost/WritePost';

function App() {
    const [login, setLogin] = useState(() => localStorage.getItem('jwt') ? undefined : null)
    const [posts, setPosts] = useState(null)
    const [postsError, setPostsError] = useState(false)
    const [postsVersion, setPostsVersion] = useState(0)

    useEffect(() => {
        const jwt = localStorage.getItem('jwt')
        if (!jwt) return
        const controller = new AbortController()
        axios.get('/api/jwt', {params: {jwt}, signal: controller.signal}).then(({data}) => {
            if (localStorage.getItem('jwt') === jwt) {
                if (!data.login) localStorage.removeItem('jwt')
                setLogin(data.login || null)
            }
        }).catch(error => {
            if (!controller.signal.aborted && localStorage.getItem('jwt') === jwt) {
                if (error.response?.status === 401) localStorage.removeItem('jwt')
                setLogin(null)
            }
        })
        return () => controller.abort()
    }, [])

    useEffect(() => {
        const controller = new AbortController()
        let loading = false

        async function loadPosts() {
            if (loading) return
            loading = true
            try {
                const {data} = await axios.get('/api/posts', {signal: controller.signal})
                if (!controller.signal.aborted) {
                    setPosts(data)
                    setPostsError(false)
                }
            } catch {
                if (!controller.signal.aborted) setPostsError(true)
            } finally {
                loading = false
            }
        }

        loadPosts()
        const timer = setInterval(loadPosts, 5000)
        return () => {
            clearInterval(timer)
            controller.abort()
        }
    }, [postsVersion])

    function protect(page) {
        if (login === undefined) return <p>Loading...</p>
        return login ? page : <Navigate to="/enter" replace/>
    }

    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route element={<Application login={login} setLogin={setLogin} posts={posts || []}/>}>
                        <Route index element={<Index posts={posts} error={postsError}/>}/>
                        <Route path="posts" element={<Index posts={posts} error={postsError}/>}/>
                        <Route path="posts/:id" element={<PostPage posts={posts} error={postsError}/>}/>
                        <Route path="enter" element={<Enter key="enter" setLogin={setLogin}/>}/>
                        <Route path="register" element={<Enter key="register" setLogin={setLogin} register/>}/>
                        <Route path="users" element={protect(<Users/>)}/>
                        <Route path="write-post" element={protect(
                            <WritePost onCreated={() => setPostsVersion(version => version + 1)}/>
                        )}/>
                        <Route path="404" element={<h2>404 — Page not found</h2>}/>
                        <Route path="*" element={<Navigate to="/404" replace/>}/>
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App;
