import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { Collections } from '@/components/collections'
import { Lookbook } from '@/components/lookbook'
import { Story } from '@/components/story'
import { InstagramFeed } from '@/components/instagram-feed'
import { Footer } from '@/components/footer'
import { ContactFab } from '@/components/contact-fab'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Collections />
      <Lookbook />
      <Story />
      <InstagramFeed />
      <Footer />
      <ContactFab />
    </main>
  )
}
