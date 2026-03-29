import React from 'react'
import Hero from '../components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import Technical_Skills from '@/components/Technical_Skills'
export default function page() {
  return (
    <main>
      <Hero/>
    <About/>
    <Technical_Skills/>
    <Projects/>
    <Contact/>
    
    
    </main>
  )
}
