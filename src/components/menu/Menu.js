import React from 'react'
import './Menu.css'
import { Link } from 'react-router-dom'
import menu1 from './pictures/menu1.jpg'
import menu2 from './pictures/menu2.jpg'
import menu3 from './pictures/menu3.jpg'
import menu4 from './pictures/menu4.jpg'
import menu5 from './pictures/menu5.jpg'
import menu6 from './pictures/menu6.jpg'

const Menu = () => {
  return (
    <div>
      <section className='menu' id='menu'>
        <h1 className='heading'>our <span>menu</span></h1>

        <div className='box-container'>

          <div className='box'>
            <img src={menu1} alt></img>
            <h3>tasty and healty</h3>
            <div className='price'>$15.99 <span>20.99</span></div>
            <Link to='#' className='btn'>add to cart</Link>
          </div>

          <div className='box'>
            <img src={menu2} alt></img>
            <h3>tasty and healty</h3>
            <div className='price'>$15.99 <span>20.99</span></div>
            <Link to='#' className='btn'>add to cart</Link>
          </div>

          <div className='box'>
            <img src={menu3} alt></img>
            <h3>tasty and healty</h3>
            <div className='price'>$15.99 <span>20.99</span></div>
            <Link to='#' className='btn'>add to cart</Link>
          </div>

          <div className='box'>
            <img src={menu4} alt></img>
            <h3>tasty and healty</h3>
            <div className='price'>$15.99 <span>20.99</span></div>
            <Link to='#' className='btn'>add to cart</Link>
          </div>

          <div className='box'>
            <img src={menu5} alt></img>
            <h3>tasty and healty</h3>
            <div className='price'>$15.99 <span>20.99</span></div>
            <Link to='#' className='btn'>add to cart</Link>
          </div>

          <div className='box'>
            <img src={menu6} alt></img>
            <h3>tasty and healty</h3>
            <div className='price'>$15.99 <span>20.99</span></div>
            <Link to='#' className='btn'>add to cart</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Menu