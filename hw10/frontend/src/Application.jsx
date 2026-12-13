import React from 'react';
import {Outlet} from 'react-router-dom';
import Middle from './components/Middle/Middle';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';

function Application({login, setLogin, posts}) {
    return (
        <div>
            <Header setLogin={setLogin} login={login}/>
            <Middle posts={posts} page={<Outlet/>}/>
            <Footer/>
        </div>
    )
}

export default Application;
