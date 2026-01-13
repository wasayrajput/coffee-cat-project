import React from 'react'
import './Home.css'
import coffeeBanner from './coffeeBanner.jpeg'
import { Link } from 'react-router-dom'

const Home = () => {

    const coffeeBannerStyle = {
        '--coffeeBanner-image': `url(${coffeeBanner})`
    };
  return (
    <div>
        <section className='home' id='home' style={coffeeBannerStyle}>
            <div id='top'></div>
            <div className='content'>
                <h3>Fresh coffee in the morning</h3>
                <p>The aroma of freshly brewed coffee filled the entire house with warmth and comfort instantly.</p>
                <Link to='#' className='btn'>Get yours now</Link>
            </div>
        </section>
    </div>
  )
}

export default Home