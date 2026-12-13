import React from 'react';
import Section from './Section/Section';
import cl from './Aside.module.css';

const Aside = ({posts}) => (
    <aside className={cl.sidePosts}>
        {posts.slice(0, 2).map(post => <Section post={post} key={post.id}/>)}
    </aside>
)

export default Aside;
