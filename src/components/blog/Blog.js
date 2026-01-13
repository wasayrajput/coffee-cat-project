import React from 'react'
import './Blog.css'
import { Link } from 'react-router-dom'
import blog1 from './pictures/blog1.jpg'
import blog2 from './pictures/blog2.jpg'
import blog3 from './pictures/blog3.jpg'


const Blog = () => {
  return (
    <div>
      <section className='blog' id='blog'>

        <h1 className='heading'>our <span>blogs</span></h1>

        <div className='box-container'>

          <div className='box'>
            <div className='image'>
              <img src={blog1} alt=''></img>
            </div>
            <div className='content'>
              <Link to='' className='title'>tasty and refreshing coffee</Link>
              <span>by admin / 17th oct, 2025</span>
              <p>Coffee beans, roast, brew, flavor, aroma, morning, pick-me-up, delight, beans, passion</p>
              <Link to='' className='btn'>read more</Link>
            </div>
          </div>

          <div className='box'>
            <div className='image'>
              <img src={blog2} alt=''></img>
            </div>
            <div className='content'>
              <Link to='' className='title'>tasty and refreshing coffee</Link>
              <span>by admin / 17th oct, 2025</span>
              <p>Savor the rich flavors and aromas of our expertly crafted coffee, a perfect daily Dose</p>
              <Link to='' className='btn'>read more</Link>
            </div>
          </div>

          <div className='box'>
            <div className='image'>
              <img src={blog3} alt=''></img>
            </div>
            <div className='content'>
              <Link to='' className='title'>tasty and refreshing coffee</Link>
              <span>by admin / 17th oct, 2025</span>
              <p>Discover the perfect blend of rich flavors and aromas in every cup of our specialty coffee.</p>
              <Link to='' className='btn'>read more</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog