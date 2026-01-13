import React, { useState, useEffect } from 'react'
import './Header.css'
import { Link, } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import logo from './logo.png'
import logo2 from './logo2.png'
import { FaSearch } from "react-icons/fa";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { IoMenu } from "react-icons/io5";
import { FaRegTimesCircle } from "react-icons/fa";
import seed1 from './seed1.jpg'
import seed2 from './seed2.jpg'
import seed3 from './seed3.jpg'
import seed4 from './seed4.jpg'
import { HashLink } from 'react-router-hash-link';
import { FaRegCircleUser } from "react-icons/fa6";
import { FaUser } from "react-icons/fa6";
import { MdLogin } from "react-icons/md";
import { useFormik } from 'formik'



import * as Yup from 'yup'

export const signupSchema = Yup.object({
    name: Yup.string().min(3).max(20).required('please enter your name'),
    email: Yup.string().email('please enter valid email').required('please enter your email'),
    password: Yup.string().required('please enter your password'),
    rpassword: Yup.string().oneOf([Yup.ref('password')], 'Password do not matche!').required('Please enter confirm password')
})



const initialValues = {
  name:'',
  email:'',
  password:'',
  rpassword: ''
}

    

const Header = () => {
    

    const location = useLocation(); 
    const currentHash = location.hash;

    const getNavLinkClassName = (hash) => {
        if (hash === "" && currentHash === "") {
            return "links active-link";
        }
        if (hash !== "" && currentHash === hash) {
            return "links active-link";
        }
        return 'links';
    };

    const [isCartOpen, setIsCartOpen] = useState(false); 

    const toggleCart = () => {
        setIsCartOpen(!isCartOpen);
        setIsSearchOpen(false);
        setIsMenuOpen(false);
        setIsSignupOpen(false);
        
    };

    const [isSearchOpen, setIsSearchOpen] = useState(false); 

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
        setIsMenuOpen(false);
        setIsCartOpen(false);
        setIsSignupOpen(false);
    };

    const [isMenuOpen, setIsMenuOpen] = useState(false); 

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        setIsSearchOpen(false);
        setIsCartOpen(false);
        setIsSignupOpen(false);
    };
    
    const [isSignupOpen, setIsSignupOpen] = useState(false); 

    const toggleSignup = () => {
        setIsSignupOpen(!isSignupOpen);
        setIsSearchOpen(false);
        setIsCartOpen(false);
        setIsMenuOpen(false);
    };


    const {values, handleBlur, handleChange, handleSubmit, errors, touched} = useFormik({
        initialValues,
        validationSchema: signupSchema,
        onSubmit: (values, actions) => {
        console.log(values);
        actions.resetForm();
     
       }
    })




  return (
    <div>
        <header className='header'>
            <Link to=''>
              <img src={logo} alt=''></img>
            </Link>
            
            
            <nav className={`navbar ${isMenuOpen ? 'active' : ''}`}>
                <div key={currentHash}>
                <HashLink smooth to='/#' className={getNavLinkClassName('')}>Home</HashLink>
                <HashLink smooth to='/#about' className={getNavLinkClassName('#about')}>About</HashLink>
                <HashLink smooth to='/#menu' className={getNavLinkClassName('#menu')}>Menu</HashLink>
                <HashLink smooth to='/#products' className={getNavLinkClassName('#products')}>Products</HashLink>
                <HashLink smooth to='/#review' className={getNavLinkClassName('#review')}>Review</HashLink>
                <HashLink smooth to='/#contact' className={getNavLinkClassName('#contact')}>Contact</HashLink>
                <HashLink smooth to='/#blog' className={getNavLinkClassName('#blog')}>Blogs</HashLink>
                </div>
            </nav>

            <div className='icons'>
                {/* <FaRegCircleUser className='icon' onClick={toggleSignup} /> */}
                <MdLogin className='icon' onClick={toggleSignup}/>
               
              <FaSearch className='icon' onClick={toggleSearch} id='search-btn'/>
              <PiShoppingCartSimpleFill className='icon fa-cart' onClick={toggleCart} id='cart-btn'/>
              {/* <li><NavLink to='' className='icon' >{add}</NavLink></li> */}
              {/* <FaUser className='icon' /> */}
              <IoMenu className='icon fa-menu' onClick={toggleMenu} id='menu-btn'/>
            </div>

            <div className={`search-form ${isSearchOpen ? 'active' : ''}`}>
                <input type='text' id='search-box' placeholder='search here...'></input>
                <label for='search-box' ><FaSearch className='i-search'/></label>
            </div>

            <div className={`cart-items-container ${isCartOpen ? 'active' : ''}`}>
                <div className='cart-item'>
                    <span><FaRegTimesCircle /></span>
                    <img src={seed1} alt=''></img>
                    <div className='content'>
                        <h3>Cart item 01</h3>
                        <div className='price'>$15.99/-</div>
                    </div>
                </div>
                <div className='cart-item'>
                    <span><FaRegTimesCircle /></span>
                    <img src={seed2} alt=''></img>
                    <div className='content'>
                        <h3>Cart item 02</h3>
                        <div className='price'>$15.99/-</div>
                    </div>
                </div>
                <div className='cart-item'>
                    <span><FaRegTimesCircle /></span>
                    <img src={seed3} alt=''></img>
                    <div className='content'>
                        <h3>Cart item 03</h3>
                        <div className='price'>$15.99/-</div>
                    </div>
                </div>
                <div className='cart-item'>
                    <span><FaRegTimesCircle /></span>
                    <img src={seed4} alt=''></img>
                    <div className='content'>
                        <h3>Cart item 04</h3>
                        <div className='price'>$15.99/-</div>
                    </div>
                </div>
                <Link to='#' className='btn'>Checkout now</Link>
            </div>



    {/* <div className='login-area '> {isSignupOpen && <div className='blur'></div>} */}
        <form className={`signup-form ${isSignupOpen ? 'active' : ''}`} onSubmit={handleSubmit}>
          <p><span>Create</span> Account<img className='slogo' src={logo2} alt=''></img></p>
        <label>Your name</label>
        <input type='text' name='name' value={values.name} onBlur={handleBlur} onChange={handleChange}></input>
        <div className='errors'>
            {errors.name && touched.name && <p className='form-error'>{errors.name}</p>}
        </div>

        <label>Enter mobile number or email</label>
        <input type='email' name='email' value={values.email} onBlur={handleBlur} onChange={handleChange}></input>
        <div className='errors'>
            {errors.email && touched.email && <p className='form-error'>{errors.email}</p>}
        </div>

        <label>Password (at least 6 characters)</label>
        <input type='password' name='password' value={values.password} onBlur={handleBlur} onChange={handleChange}></input>
        <div className='errors'>
            {errors.password && touched.password && <p className='form-error'>{errors.password}</p>}
        </div>

        <label>Re-enter password</label>
        <input type='password' name='rpassword' value={values.rpassword} onBlur={handleBlur} onChange={handleChange}></input>
        <div className='errors'>
            {errors.rpassword && touched.rpassword && <p className='form-error'>{errors.rpassword}</p>}
        </div>

        <button type='submit' className='btn type-btn'>Submit</button>
      </form>
    {/* </div> */}
        </header>
    </div>
  )
}

export default Header