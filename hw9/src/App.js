import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import Register from "./components/Middle/Main/Register/Register";
import Users from "./components/Middle/Main/Users/Users";
import PostPage from "./components/Middle/Main/Post/PostPage";
import React, {useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";

function App({users: usersData = [], postsData = [], commentsData = []}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [users, setUsers] = useState(usersData)
    const [posts, setPosts] = useState(postsData)
    const [comments, setComments] = useState(commentsData)
    const [postId, setPostId] = useState(null)

    const createPost = (post) => {
        setPosts(posts => [...posts, {...post, id: nextId(posts), userId: user.id}])
    }

    const register = (login, name) => {
        setUsers(users => [...users, {id: nextId(users), login, name}])
        setPage('enter')
    }

    const openPost = (id) => {
        setPostId(id)
        setPage('post')
    }

    const createComment = (text) => {
        setComments(comments => [
            ...comments, {id: nextId(comments), postId, userId: user.id, text}
        ])
    }

    const sortedPosts = [...posts].sort((a, b) => b.id - a.id)

    const getPage = () => {
        switch (page) {
            case 'enter':
                return <Enter users={users} setUser={setUser} setPage={setPage}/>
            case 'register':
                return <Register users={users} register={register}/>
            case 'users':
                return <Users users={users}/>
            case 'writePost':
                return user
                    ? <WritePost createPost={createPost} setPage={setPage}/>
                    : <Enter users={users} setUser={setUser} setPage={setPage}/>
            case 'post':
                return <PostPage key={postId} post={posts.find(post => post.id === postId)}
                                 comments={comments.filter(comment => comment.postId === postId)}
                                 users={users} user={user} createComment={createComment}/>
            default:
                return <Index posts={sortedPosts} comments={comments} users={users} openPost={openPost}/>
        }
    }

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={sortedPosts}
                page={getPage()}
                openPost={openPost}
            />
            <Footer userCount={users.length} postCount={posts.length} setPage={setPage}/>
        </div>
    );
}

function nextId(items) {
    return items.reduce((max, item) => Math.max(max, item.id), 0) + 1
}

export default App;
