import React from 'react'
import './Footer.css'
import { Link } from 'react-router-dom'
import { FaFacebook } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";


const Footer = () => {
  return (
    <div>
        <section className='footer'>

            <div className='share'>
                <Link to=''><FaFacebook /></Link>
                <Link to=''><FaTwitterSquare /></Link>
                <Link to=''><FaInstagram /></Link>
                <Link to=''><FaPinterest /></Link>
                <Link to=''><FaYoutube /></Link>
            </div>

            <div className='links'>
                <Link to=''>home</Link>
                <Link to=''>about</Link>
                <Link to=''>menu</Link>
                <Link to=''>products</Link>
                <Link to=''>review</Link>
                <Link to=''>contact</Link>
                <Link to=''>blogs</Link>
            </div>

            <div className='credit'>
                created by <span>Roxel Studio</span> | all rights reserved
            </div>
        </section>
    </div>
  )
}

export default Footer