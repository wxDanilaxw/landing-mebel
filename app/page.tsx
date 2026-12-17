import Header from './components/Header'
import Hero from './components/Hero'
import Advantages from './components/Advantages'
import Clients from './components/Clients'
import Catalog from './components/Catalog'
import Production from './components/Production'
import Process from './components/Process'
import Portfolio from './components/Portfolio'
import Calculator from './components/Calculator'
import Reviews from './components/Reviews'
import Faq from './components/Faq'
import CtaForm from './components/CtaForm'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Advantages />
      <Clients />
      <Catalog />
      <Production />
      <Process />
      <Portfolio />
      <Calculator />
      <Reviews />
      <Faq />
      <CtaForm />
      <Contacts />
      <Footer />
      <FloatingButtons />
    </main>
  )
}