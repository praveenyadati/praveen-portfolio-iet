import React from 'react'
import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import CriteriaBanner from './components/CriteriaBanner/CriteriaBanner'
import Innovation from './components/Innovation/Innovation'
import Creativity from './components/Creativity/Creativity'
import Leadership from './components/Leadership/Leadership'
import Publications from './components/Publications/Publications'
import Awards from './components/Awards/Awards'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <CriteriaBanner />
      <Innovation />
      <Creativity />
      <Leadership />
      <Publications />
      <Awards />
      <Contact />
      <Footer />
    </>
  )
}
