import NavBar from './Components/NavBar.jsx'
import Hero from './Sections/Hero.jsx'
import ShowcaseSection from './Sections/ShowcaseSection.jsx'
import ExperienceSection from './Sections/ExperienceSection.jsx'
import TechStack from './Sections/TechStack.jsx'
import Testimonials from './Sections/Testimonials.jsx'
import Contact from './Sections/Contact.jsx'
import Footer from './Sections/Footer.jsx'
const App = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <ShowcaseSection/>
      <ExperienceSection />
      <TechStack />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}

export default App
