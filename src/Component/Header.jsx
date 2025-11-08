import React, {Component} from "react";
import './Header.css'
import { FaUser, FaBars, FaTimes } from 'react-icons/fa'



class Header extends Component{
    constructor(props) {
        super(props);
        this.state = {
            isMenuOpen: false
        };
    }

    toggleMenu = () => {
        this.setState({ isMenuOpen: !this.state.isMenuOpen });
    }

    closeMenu = () => {
        this.setState({ isMenuOpen: false });
    }

    render(){
        return(
            <>
            <header>
                <div className="logo">
                    <FaUser className="icon"></FaUser>
                    <h1>WebSpot</h1>
                </div>

                {/* Desktop Menu */}
                <ul className="mymenu desktop-menu">
                    <li><a href="#" onClick={this.closeMenu}>Home</a></li>
                    <li><a href="#about" onClick={this.closeMenu}>About</a></li>
                    <li><a href="#project" onClick={this.closeMenu}>Project</a></li>
                    <li><a href="#skills" onClick={this.closeMenu}>Skills</a></li>
                    <li><a href="#contact" onClick={this.closeMenu}>Contact</a></li>
                </ul>

                {/* Mobile Menu Button */}
                <div className="mobile-menu-toggle" onClick={this.toggleMenu}>
                    {this.state.isMenuOpen ? <FaTimes /> : <FaBars />}
                </div>

            </header>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${this.state.isMenuOpen ? 'active' : ''}`}>
                <ul className="mobile-mymenu">
                    <li><a href="#" onClick={this.closeMenu}>Home</a></li>
                    <li><a href="#about" onClick={this.closeMenu}>About</a></li>
                    <li><a href="#project" onClick={this.closeMenu}>Project</a></li>
                    <li><a href="#skills" onClick={this.closeMenu}>Skills</a></li>
                    <li><a href="#contact" onClick={this.closeMenu}>Contact</a></li>
                </ul>
            </div>
            </>
          
            )
    }
}

export default Header
