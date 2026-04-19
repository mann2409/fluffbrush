import { useNavigation } from '@/hooks/useNavigation'
import { Navbar } from '@/components/layout/Navbar'
import { WhatsAppFab } from '@/components/ui/WhatsAppFab'
import { HomePage } from '@/components/pages/HomePage'
import { ServicesPage } from '@/components/pages/ServicesPage'
import { BookingPage } from '@/components/pages/BookingPage'
import { PricingPage } from '@/components/pages/PricingPage'
import { GalleryPage } from '@/components/pages/GalleryPage'
import { AboutPage } from '@/components/pages/AboutPage'
import { ContactPage } from '@/components/pages/ContactPage'
import type { PageId } from '@/types'

function App() {
  const { currentPage, navigate } = useNavigation('home')

  const pageProps = { onNavigate: navigate }

  const pages: Record<PageId, React.ReactNode> = {
    home:     <HomePage    {...pageProps} />,
    services: <ServicesPage {...pageProps} />,
    booking:  <BookingPage  {...pageProps} />,
    pricing:  <PricingPage  {...pageProps} />,
    gallery:  <GalleryPage  {...pageProps} />,
    about:    <AboutPage    {...pageProps} />,
    contact:  <ContactPage  {...pageProps} />,
  }

  return (
    <>
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main>{pages[currentPage]}</main>
      <WhatsAppFab />
    </>
  )
}

export default App
