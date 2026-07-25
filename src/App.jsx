import LogoSection from './Sections/LogoSection.jsx'
import NavBar from './Components/NavBar.jsx'
import Hero from './Sections/Hero.jsx'
import ShowcaseSection from './Sections/ShowcaseSection.jsx'
import FeatureCads from './Sections/FeatureCads.jsx'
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
      {/* <LogoSection /> */}
      <FeatureCads/>
      <ExperienceSection />
      <TechStack />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}

export default App
