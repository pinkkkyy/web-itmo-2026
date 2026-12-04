import React from 'react';
import logo from "../../../assets/img/logo.png";
import en from "../../../assets/img/gb.png";
import ru from "../../../assets/img/ru.png";
import PageLink from '../../PageLink';

const Translations = ({setPage}) => {
    return (
        <>
            <PageLink to="index" onNavigate={() => setPage('index')}>
                <img src={logo} alt="Codeforces" title="Codeforces"/>
            </PageLink>
            <div className="languages">
                <span>
                    <img src={en} alt="In English" title="In English"/>
                </span>
                <span>
                    <img src={ru} alt="In Russian" title="In Russian"/>
                </span>
            </div>
        </>
    );
};

export default Translations;
