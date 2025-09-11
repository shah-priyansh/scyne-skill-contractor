import { Sheet, SheetContent } from '@/components/ui/sheet';
import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children, title }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="flex bg-gray-50">
      <div className="hidden md:block">
        <Sidebar />
      </div>

      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <Sidebar />
        </SheetContent>
      </Sheet>

      <div className="flex-1 flex flex-col">
          <div className={'bg-white border-gray-200'}>
              {/*<Header*/}
              {/*    title={title}*/}
              {/*    onMenuClick={() => setIsMobileMenuOpen(true)}*/}
              {/*/>*/}

              <main className="flex-1">
                  <div>
                      {children}
                  </div>

              </main>
          </div>
      </div>
    </div>
  )
}

export default Layout
