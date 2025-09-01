import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/Navbar'
import HeroSection from './component/HeroSection'
import RoofingSpecialists from './component/RoofingSpecialists'
import ThreeStepProcess from './component/ThreeStepProcess'
import 
RoofingServicesSection from './component/RoofingServicesSection'
import WhyUs from './component/WhyUs'
import RoofCarePlan from './component/RoofCarePlan'
import CommercialRoofing from './component/CommercialRoofing'
import ReviewsCarousel from './component/ReviewsCarousel'
import ContactSection from './component/ContactSection'
import Footer from './component/Footer'
import FooterBottom from './component/FooterBottom'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <Navbar/>

   <HeroSection/>
   <RoofingSpecialists/>
   <ThreeStepProcess></ThreeStepProcess>

   <RoofingServicesSection/>
   <WhyUs/>
   <RoofCarePlan/>
   <CommercialRoofing/>
   <ReviewsCarousel/>
   <Footer/>
   <FooterBottom/>
   </>
  )
}

export default App
