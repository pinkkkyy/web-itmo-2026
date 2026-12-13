import React from 'react';
import '@testing-library/jest-dom';
import {fireEvent, render, screen, within} from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios', () => ({get: jest.fn(), post: jest.fn()}));

const post = {
    id: 5,
    title: 'First post',
    text: 'Full post text',
    creationTime: '2026-12-13T08:00:00Z',
    user: {id: 1, login: 'alice'}
}

beforeEach(() => {
    localStorage.clear()
    window.history.replaceState({}, '', '/')
    axios.get.mockReset()
    axios.post.mockReset()
    axios.get.mockImplementation(url => Promise.resolve({data: url === '/api/jwt' ? post.user : []}))
})

test('redirects a guest from Users and handles unknown routes', async () => {
    window.history.replaceState({}, '', '/users')
    const {unmount} = render(<App/>)
    expect(await screen.findByLabelText('Login')).toBeInTheDocument()
    expect(window.location.pathname).toBe('/enter')
    expect(axios.get).not.toHaveBeenCalledWith('/api/users', expect.anything())

    unmount()
    window.history.replaceState({}, '', '/missing')
    render(<App/>)
    expect(await screen.findByRole('heading', {name: /404/})).toBeInTheDocument()
    expect(window.location.pathname).toBe('/404')
})

test('validates registration and signs the user in after success', async () => {
    axios.post.mockResolvedValue({data: 'test-token'})
    window.history.replaceState({}, '', '/register')
    render(<App/>)

    const login = screen.getByLabelText('Login')
    fireEvent.change(login, {target: {value: 'Alice'}})
    fireEvent.change(screen.getByLabelText('Password'), {target: {value: 'secret'}})
    fireEvent.click(screen.getByRole('button', {name: 'Register'}))
    expect(screen.getByRole('alert')).toHaveTextContent('lowercase Latin letters')
    expect(axios.post).not.toHaveBeenCalled()

    fireEvent.change(login, {target: {value: 'alice'}})
    fireEvent.click(screen.getByRole('button', {name: 'Register'}))
    expect(await screen.findByRole('link', {name: 'Logout'})).toBeInTheDocument()
    expect(axios.post).toHaveBeenCalledWith('/api/users', {login: 'alice', password: 'secret'})
    expect(window.location.pathname).toBe('/')
})

test('refreshes the homepage and sidebar after publication and opens a post', async () => {
    localStorage.setItem('jwt', 'test-token')
    axios.post.mockImplementation(() => {
        axios.get.mockResolvedValue({data: [post]})
        return Promise.resolve({data: post})
    })
    window.history.replaceState({}, '', '/write-post')
    render(<App/>)

    fireEvent.change(await screen.findByLabelText('Title'), {target: {value: post.title}})
    fireEvent.change(screen.getByLabelText('Text'), {target: {value: post.text}})
    fireEvent.click(screen.getByRole('button', {name: 'Write'}))
    expect(await screen.findByRole('heading', {name: post.title})).toBeInTheDocument()
    expect(axios.post).toHaveBeenCalledWith('/api/posts', {title: post.title, text: post.text}, {
        headers: {Authorization: 'Bearer test-token'}
    })

    const sidebar = screen.getByRole('complementary')
    expect(within(sidebar).getByText(post.title)).toBeInTheDocument()
    fireEvent.click(within(sidebar).getByRole('link', {name: 'View all'}))
    const main = screen.getByRole('main')
    expect(within(main).getByText(post.text)).toBeInTheDocument()
    expect(within(main).getByText(/By alice/)).toBeInTheDocument()
    expect(window.location.pathname).toBe('/posts/5')
})
