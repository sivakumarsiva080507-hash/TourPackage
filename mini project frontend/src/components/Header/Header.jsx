
import React, { useState, useEffect } from 'react';
import { assets } from '../../assets/assets';
import './Header.css';

const Header = () => {
    const [currentindex, setCurrentindex] = useState(0);

    const images = [
        assets.hero2,
        assets.hero,
        assets.hero3
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentindex((prevIndex) =>
                (prevIndex + 1) % images.length
            );
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div
            className="hero"
            style={{
                backgroundImage: `url(${images[currentindex]})`
            }}
        >
            
        </div>
    );
};

export default Header;
