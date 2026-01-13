import React from 'react'
import './Contact.css'
import { FaUser } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";


const Contact = () => {
  return (
    <div>
      <section className='contact' id='contact'>

        <h1 className='heading'><span>contact </span>us</h1>

        <div className='row'>

          <iframe className='map' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13609.219566632493!2d74.30812515541992!3d31.488302299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190575cba4d491%3A0xf485f7a236be2098!2sRumaisa%E2%80%99s%20Coffee%20House!5e0!3m2!1sen!2s!4v1760701062856!5m2!1sen!2s" allowfullscreen="" loading="lazy"></iframe>

          <form action=''>
            <h3>get in touch</h3>
            <div className='inputBox'>
              <span><FaUser /></span>
              <input type='text' placeholder='name'></input>
            </div>

            <div className='inputBox'>
              <span><FaEnvelope /></span>
              <input type='email' placeholder='email'></input>
            </div>

            <div className='inputBox'>
              <span><FaPhoneAlt /></span>
              <input type='contact' placeholder='number'></input>
            </div>
            <input type='submit' value='contact now' className='btn'></input>
          </form>

        </div>
      </section>
    </div>
  )
}

export default Contact