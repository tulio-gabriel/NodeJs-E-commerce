import React from 'react';
import "./Navbar.css"
import navlogo from '../../assets/nav-logo.svg'
import navProfile from '../../assets/nav-profile.svg'

const Navbar = () => {
	return (
		<nav className='navbar'>
			<img src={navlogo} alt="Navbar Logo" className='nav-logo'/>
			<img src={navProfile} alt="nav profile"  className='nav-profile'/>
		</nav>
	);
};

export default Navbar;