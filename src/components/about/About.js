import React from 'react'
import './About.css'
import { Link } from 'react-router-dom'
import about1 from './pictures/about1.jpg'

const About = () => {
  return (
    <div>
        <section className='about' id='about'>
            <h1 className='heading'><span>about</span> us</h1>
            <div className='row'>
                <div className='image'>
                    <img src={about1} alt></img>
                </div>

                <div className='content'>
                    <h3>what makes our coffee special?</h3>
                    <p>Our coffee is special because it's made from high-quality Arabica beans, carefully roasted to perfection, and brewed with love to bring out the rich flavor and aroma every time.</p>
                    <p>Our coffee stands out due to its unique blend of flavors, sourced from the finest beans, roasted to perfection, and crafted with passion to deliver an unforgettable taste experience every time always.</p>
                    <Link to='#' className='btn'>learn more</Link>
                </div>
            </div>
        </section>
    </div>
  )
}

export default About