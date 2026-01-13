import React from 'react'
import './Review.css'
import { LiaStarSolid } from "react-icons/lia";
import { IoMdQuote } from "react-icons/io";
import p1 from './pictures/p1.jpg'
import p2 from './pictures/p2.jpg'
import p3 from './pictures/p3.jpg'


const Review = () => {
  return (
    <div>
      <section className='review' id='review'>

        <h1 className='heading'>customer's <span>review</span></h1>

        <div className='box-container'>
          <div className='box'>
            <div className='quote' ><IoMdQuote /></div>
            <p>"Rich aroma, smooth flavor, and perfect blend! This coffee is a game-changer. Luscious taste that's not too strong or weak, just perfect for my daily cup, highly recommend!"</p>
            <img src={p1} alt='' className='user'></img>
            <h3>Ava Morales</h3>
            <div className='stars'>
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
            </div>
          </div>

          <div className='box'>
            <div className='quote' ><IoMdQuote /></div>
            <p>"I'm obsessed with this coffee! Rich aroma, smooth flavor, and perfect balance of acidity. It's my daily go-to, and I've converted all my friends to this amazing brew!"</p>
            <img src={p2} alt='' className='user'></img>
            <h3>Ethan Kim</h3>
            <div className='stars'>
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
            </div>
          </div>

          <div className='box'>
            <div className='quote' ><IoMdQuote /></div>
            <p>"Exceptional service and quality product! The team was knowledgeable, responsive, and ensured a smooth process. I'm thrilled with my purchase and highly recommend to All!"</p>
            <img src={p3} alt='' className='user'></img>
            <h3>Alvaro Morte</h3>
            <div className='stars'>
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
               <LiaStarSolid className='star' />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Review