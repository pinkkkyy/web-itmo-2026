import React from 'react';
import {Link} from 'react-router-dom';
import logo from "../../../assets/img/logo.png";
import en from "../../../assets/img/gb.png";
import ru from "../../../assets/img/ru.png";

const Translations = () => {
    return (
        <>
            <Link to="/">
                <img src={logo} alt="Codeforces" title="Codeforces"/>
            </Link>
            <div className="languages">
                <img src={en} alt="English" title="English"/>{' '}
                <img src={ru} alt="Russian" title="Russian"/>
            </div>
        </>
    );
};

export default Translations;