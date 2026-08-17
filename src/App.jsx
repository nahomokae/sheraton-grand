import { UIProvider } from './context/UIContext.jsx'
import { BookingProvider } from './context/BookingContext.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import Offers from './components/Offers.jsx'
import Rooms from './components/Rooms.jsx'
import Experience from './components/Experience.jsx'
import Dining from './components/Dining.jsx'
import Events from './components/Events.jsx'
import Gallery from './components/Gallery.jsx'
import Testimonials from './components/Testimonials.jsx'
import Stats from './components/Stats.jsx'
import Location from './components/Location.jsx'
import Faq from './components/Faq.jsx'
import Newsletter from './components/Newsletter.jsx'
import Footer from './components/Footer.jsx'
import BookingModal from './components/BookingModal.jsx'
import Concierge from './components/Concierge.jsx'
import Toast from './components/Toast.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <UIProvider>
      <BookingProvider>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">
          <Hero />
          <Ticker />
          <Offers />
          <Rooms />
          <Experience />
          <Dining />
          <Events />
          <Gallery />
          <Testimonials />
          <Stats />
          <Location />
          <Faq />
          <Newsletter />
        </main>
        <Footer />
        <BookingModal />
        <Concierge />
        <BackToTop />
        <Toast />
      </BookingProvider>
    </UIProvider>
  )
}