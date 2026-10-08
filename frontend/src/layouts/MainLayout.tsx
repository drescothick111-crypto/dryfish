import React from 'react'
import Header from '../components/common/Header'
import Footer from '../components/common/Footer'
import MobileNav from '../components/common/MobileNav'

interface MainLayoutProps {
  children: React.ReactNode
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-16 md:pt-20">
        {children}
      </main>
      <Footer />
      <MobileNav />
    </div>
  )
}

export default MainLayout
