import React from 'react';
import { Link } from 'react-router-dom';
import './style/BackToHomeButton.css'

const BackToHomeButton = () => {
    return (
        <div className="back-to-home">
            <Link to="/">Повернутися на головну</Link>
        </div>
    );
}

export default BackToHomeButton;