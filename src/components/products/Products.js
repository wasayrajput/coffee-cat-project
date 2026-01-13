import React from 'react'
import './Products.css'
import { Link } from 'react-router-dom'
import { IoIosCart } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { LiaStarSolid } from "react-icons/lia";
import product1 from './pictures/product1.jpg'
import product2 from './pictures/product2.jpg'
import product3 from './pictures/product3.jpg'


const Products = () => {
  return (
    <div>
      <section className='products' id='products'>
        <h1 className='heading'><span>our </span>products</h1>

        <div className='box-container'>
          <div className='box'>
            <div className='icons'>
              <Link to='#' className='ico'><IoIosCart /></Link>
              <Link to='#' className='ico'><FaHeart /></Link>
              <Link to='#' className='ico'><MdOutlineRemoveRedEye /></Link>
            </div>

            <div className='image'>
              <img src={product1}></img>
            </div>

            <div className='content'>
              <h3>fresh coffee</h3>
              <div className='stars'>
                   <LiaStarSolid className='star'/>
                   <LiaStarSolid className='star' />
                   <LiaStarSolid className='star'/>
                   <LiaStarSolid className='star'/>
                   <LiaStarSolid className='star'/>
              </div>

              <div className='price'>$15.99 <span>$20.99</span></div>
            </div>

          </div> 
          <div className='box'>
            <div className='icons'>
              <Link to='#' className='ico'><IoIosCart /></Link>
              <Link to='#' className='ico'><FaHeart /></Link>
              <Link to='#' className='ico'><MdOutlineRemoveRedEye /></Link>
            </div>

            <div className='image'>
              <img src={product2}></img>
            </div>

            <div className='content'>
              <h3>fresh coffee</h3>
              <div className='stars'>
                   <LiaStarSolid className='star' />
                   <LiaStarSolid className='star' />
                   <LiaStarSolid className='star' />
                   <LiaStarSolid className='star' />
                   <LiaStarSolid className='star' />
              </div>

              <div className='price'>$15.99 <span>$20.99</span></div>
            </div>

          </div> 
          <div className='box'>
            <div className='icons'>
              <Link to='#' className='ico'><IoIosCart /></Link>
              <Link to='#' className='ico'><FaHeart /></Link>
              <Link to='#' className='ico'><MdOutlineRemoveRedEye /></Link>
            </div>

            <div className='image'>
              <img src={product3}></img>
            </div>

            <div className='content'>
              <h3>fresh coffee</h3>
              <div className='stars'>
                   <LiaStarSolid className='star' />
                   <LiaStarSolid className='star' />
                   <LiaStarSolid className='star' />
                   <LiaStarSolid className='star' />
                   <LiaStarSolid className='star' />
              </div>

              <div className='price'>$15.99 <span>$20.99</span></div>
            </div>
          </div> 
        </div>
      </section>
    </div>
  )
}

export default Products