import React from 'react';
import {fireEvent, render, screen, within} from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

const users = [{id: 4, login: 'reader', name: 'Anna Reader'}]
const posts = [
    {id: 2, title: 'First post', text: 'First text'},
    {id: 5, title: 'Second post', text: 'Second text'},
    {id: 3, title: 'Third post', text: 'Third text'}
]

function follow(name) {
    fireEvent.click(screen.getByRole('link', {name}))
}

function fill(label, value) {
    fireEvent.change(screen.getByLabelText(label), {target: {value}})
}

function enter(login) {
    fill('Login', login)
    fill('Password', 'example')
    fireEvent.click(screen.getByRole('button', {name: 'Enter'}))
}

test('a guest can see users and register with a unique valid login', () => {
    render(<App users={users} postsData={posts}/>)
    follow('Users')
    expect(screen.getByRole('row', {name: '4 reader Anna Reader'})).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Users: 1 | Posts: 3')
    follow('Register')

    fill('Name', 'New Reader')
    for (const login of ['ab', 'a'.repeat(17), 'Reader', 'abc1']) {
        fill('Login', login)
        fireEvent.click(screen.getByRole('button', {name: 'Register'}))
        expect(screen.getByRole('alert')).toHaveTextContent('3 to 16 lowercase Latin letters')
    }

    fill('Login', 'reader')
    fireEvent.click(screen.getByRole('button', {name: 'Register'}))
    expect(screen.getByRole('alert')).toHaveTextContent('already taken')

    fill('Login', 'newreader')
    for (const name of ['   ', 'a'.repeat(33)]) {
        fill('Name', name)
        fireEvent.click(screen.getByRole('button', {name: 'Register'}))
        expect(screen.getByRole('alert')).toHaveTextContent('1 to 32 characters')
    }

    fill('Name', 'New Reader')
    fireEvent.click(screen.getByRole('button', {name: 'Register'}))
    enter('newreader')
    expect(screen.getByRole('banner')).toHaveTextContent('New Reader (newreader)')
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Users: 2 | Posts: 3')
    follow('Users')
    expect(screen.getByRole('row', {name: '5 newreader New Reader'})).toBeInTheDocument()
})

test('post links show the selected post and comments are counted and kept per post', () => {
    const comments = [{id: 1, postId: 5, userId: 4, text: 'Existing comment'}]
    render(<App users={users} postsData={posts} commentsData={comments}/>)
    const main = within(screen.getByRole('main'))
    const titles = main.getAllByRole('heading').map(heading => heading.textContent)
    expect(titles).toEqual(['Second post', 'Third post', 'First post'])
    expect(posts.map(post => post.id)).toEqual([2, 5, 3])
    expect(within(main.getAllByRole('article')[0]).getByText('Comments: 1')).toBeInTheDocument()

    const side = within(screen.getByRole('complementary'))
    fireEvent.click(side.getAllByRole('link', {name: 'View all'})[0])
    expect(main.getByText('Second text')).toBeInTheDocument()
    expect(main.getByText('Existing comment')).toBeInTheDocument()
    expect(main.getByText('Anna Reader (reader)')).toBeInTheDocument()
    expect(main.queryByLabelText('Comment')).toBeNull()

    follow('Enter')
    enter('reader')
    follow('Second post')
    fireEvent.click(main.getByRole('button', {name: 'Add comment'}))
    expect(main.getByRole('alert')).toHaveTextContent('Comment cannot be empty')
    fill('Comment', 'Another comment')
    fireEvent.click(main.getByRole('button', {name: 'Add comment'}))
    expect(main.getByLabelText('Comment')).toHaveValue('')
    expect(main.getByText('Another comment')).toBeInTheDocument()
    expect(main.getByText('Comments: 2')).toBeInTheDocument()
    follow('Logout')
    expect(main.queryByLabelText('Comment')).toBeNull()
    expect(main.getByText('Another comment')).toBeInTheDocument()

    follow('Home')
    expect(within(main.getAllByRole('article')[0]).getByText('Comments: 2')).toBeInTheDocument()
    follow('Third post')
    expect(main.queryByText('Another comment')).toBeNull()
    expect(main.getByText('Comments: 0')).toBeInTheDocument()
})

test('a signed-in user can create the first post and the footer updates', () => {
    render(<App users={users}/>)
    follow('Enter')
    fill('Login', 'reader')
    fireEvent.click(screen.getByRole('button', {name: 'Enter'}))
    expect(screen.getByText('Password or login could not be empty')).toBeInTheDocument()
    enter('reader')
    follow('Write Post')
    fill('Title', 'New post')
    fill('Text', 'New text')
    fireEvent.click(screen.getByRole('button', {name: 'Write'}))
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Users: 1 | Posts: 1')
    expect(screen.getByRole('link', {name: 'New post'})).toHaveAttribute('href', '#post-1')
    follow('New post')
    expect(within(screen.getByRole('main')).getByText('New text')).toBeInTheDocument()
})
