import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Description from '../components/Description'
import Working from '../components/Working'
import Reviews from '../components/Reviews'
import FAQs from '../components/FAQs'
import Footer from '../components/Footer'

const LandingPage = () => {
  return (
    <div>
      <Hero />
      <Description/>
      <Working/>
      <Reviews/>
      <FAQs/>
      <Footer/>
    </div>
  )
}

export default LandingPage