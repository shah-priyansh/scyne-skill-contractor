import { Sheet, SheetContent } from '@/components/ui/sheet';
import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children, title }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="hidden md:block">
        <Sidebar />
      </div>

      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <Sidebar />
        </SheetContent>
      </Sheet>

      <div className="flex-1 flex flex-col min-w-0 p-2 bg-[var(--bg-light)] box-shadow-[0px_0px_10px_0px_rgba(0,0,0,0.1)]">
          <div className={'bg-white border-gray-200 shadow-sm rounded-[16px]'}>
              <Header
                  title={title}
                  onMenuClick={() => setIsMobileMenuOpen(true)}
              />

              <main className="flex-1">
                  <div className={'p-5'}>
                      {children}
                  </div>

              </main>
          </div>
      </div>
    </div>
  )
}

export default Layout
