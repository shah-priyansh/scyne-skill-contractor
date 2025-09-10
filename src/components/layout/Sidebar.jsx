import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import {
  BanknoteIcon,
  BarChart3,
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  PiggyBank,
  Users
} from 'lucide-react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [isOrganizationOpen, setIsOrganizationOpen] = useState(true)


  const MySkillsIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_7660_4501)">
        <path d="M10.3086 7.40039H14.6836" stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round"
          strokeLinejoin="round" />
        <path d="M5.31641 7.40039L5.94141 8.02539L7.81641 6.15039" stroke="#7C7C7C" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.3086 13.2339H14.6836" stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round"
          strokeLinejoin="round" />
        <path d="M5.31641 13.2339L5.94141 13.8589L7.81641 11.9839" stroke="#7C7C7C" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M7.49935 18.3332H12.4993C16.666 18.3332 18.3327 16.6665 18.3327 12.4998V7.49984C18.3327 3.33317 16.666 1.6665 12.4993 1.6665H7.49935C3.33268 1.6665 1.66602 3.33317 1.66602 7.49984V12.4998C1.66602 16.6665 3.33268 18.3332 7.49935 18.3332Z"
          stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <defs>
        <clipPath id="clip0_7660_4501">
          <rect width="20" height="20" fill="white" />
        </clipPath>
      </defs>
    </svg>

  );

  const Endorsement = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 9.16785C16.1625 9.00451 17.0575 8.00785 17.06 6.80035C17.06 5.61035 16.1925 4.62368 15.055 4.43701"
        stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M16.5352 11.9626C17.661 12.131 18.4468 12.5251 18.4468 13.3376C18.4468 13.8968 18.0768 14.2601 17.4785 14.4885"
        stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path fillRule="evenodd" clipRule="evenodd"
        d="M10.001 12.3071C7.32266 12.3071 5.03516 12.713 5.03516 14.3338C5.03516 15.9538 7.30849 16.3713 10.001 16.3713C12.6793 16.3713 14.966 15.9696 14.966 14.348C14.966 12.7263 12.6935 12.3071 10.001 12.3071Z"
        stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path fillRule="evenodd" clipRule="evenodd"
        d="M10.0009 9.99391C11.7584 9.99391 13.1834 8.56974 13.1834 6.81141C13.1834 5.05391 11.7584 3.62891 10.0009 3.62891C8.24338 3.62891 6.81838 5.05391 6.81838 6.81141C6.81172 8.56307 8.22588 9.98807 9.97755 9.99391H10.0009Z"
        stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M4.99945 9.16784C3.83612 9.00451 2.94195 8.00784 2.93945 6.80034C2.93945 5.61034 3.80695 4.62368 4.94445 4.43701"
        stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M3.4644 11.9626C2.33857 12.131 1.55273 12.5251 1.55273 13.3376C1.55273 13.8968 1.92273 14.2601 2.52107 14.4885"
        stroke="#7C7C7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>


  );


  const navigationItems = [
    {
      id: 'profile',
      label: 'My Skills',
      icon: MySkillsIcon,
      path: '/profile',
      isActive: location.pathname === '/profile'
    }
  ]

  const organizationItems = [
    {
      id: 'skills-overview',
      label: 'Skills Overview',
      // icon: BarChart3,
      path: '/skills-overview',
      isActive: location.pathname === '/skills-overview'
    },
    {
      id: 'hierarchy',
      label: 'Organization Chart',
      // icon: BarChart3,
      path: '/hierarchy',
      isActive: location.pathname === '/hierarchy'
    },
    {
      id: 'skill-categories',
      label: 'Skill Categories',
      // icon: Users,
      path: '/skill-categories',
      isActive: location.pathname === '/skill-categories'
    }
  ]

  const otherItems = [
    {
      id: 'endorsement',
      label: 'Endorsement',
      //icon: Users,
      icon: Endorsement,
      path: '/endorsement',
      isActive: location.pathname === '/endorsement'
    },
  ]

  const handleNavigation = (path) => {
    navigate(path)
  }

  const NavItem = ({ item, className = "" }) => (
    <Button
      variant="ghost"
      className={cn(
        "cursor-pointer w-full justify-start px-3 py-2 h-auto font-normal transition-all duration-200 rounded-lg",
        item.isActive
          ? "menu-active bg-gradient-to-b from-[#464E7E] to-[#7388BE] text-white shadow-sm"
          : "text-gray-600 hover:bg-gradient-to-b hover:from-[#464E7E]/10 hover:to-[#7388BE]/10 hover:text-gray-900",
        className
      )}
      onClick={() => handleNavigation(item.path)}
    >
      {item.icon && <item.icon className="mr-3 h-4 w-4" />}
      {item.label}
    </Button>
  )

  return (
    <div className="w-64 h-full rounded-none flex flex-col bg-[var(--bg-light)]">
      <img className='cursor-pointer' onClick={() => navigate('/profile')} src="assets/img/logo-2.png" alt="scyne logo" width={300} height={300} />

      <CardContent className="flex-1 p-4 space-y-2">
        {/* My Skills Section */}
        <div className="space-y-1">
          {navigationItems.map((item) => (
            <NavItem className={'flex gap-2'} key={item.id} item={item} />
          ))}
        </div>

        {/* Organization Section */}
        <div className="space-y-1">
          <Button
            variant="ghost"
            className="cursor-pointer w-full justify-between px-3 py-2 h-auto font-normal text-gray-600 hover:bg-gradient-to-b hover:from-[#464E7E]/10 hover:to-[#7388BE]/10 hover:text-gray-900 transition-all duration-200 rounded-lg"
            onClick={() => setIsOrganizationOpen(!isOrganizationOpen)}
          >
            <div className="flex gap-2 items-center">
              <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M18.3346 14.8333V17.3333H1.66797V14.8333C1.66797 14.375 2.04297 14 2.5013 14H17.5013C17.9596 14 18.3346 14.375 18.3346 14.8333Z"
                  fill="#7C7C7C" stroke="#7C7C7C" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round"
                  strokeLinejoin="round" />
                <path d="M5.33496 8.6665V13.4995H4.66797V8.6665H5.33496Z" fill="#7C7C7C" stroke="#7C7C7C" />
                <path d="M8.66699 8.6665V13.4995H8V8.6665H8.66699Z" fill="#7C7C7C" stroke="#7C7C7C" />
                <path d="M12.001 8.6665V13.4995H11.334V8.6665H12.001Z" fill="#7C7C7C" stroke="#7C7C7C" />
                <path d="M15.335 8.6665V13.4995H14.668V8.6665H15.335Z" fill="#7C7C7C" stroke="#7C7C7C" />
                <path
                  d="M0.833984 17.2083H19.167C19.1971 17.2083 19.2283 17.2208 19.2539 17.2463C19.2796 17.272 19.292 17.3031 19.292 17.3333C19.292 17.3634 19.2796 17.3945 19.2539 17.4202C19.2283 17.4457 19.1971 17.4583 19.167 17.4583H0.833984C0.803837 17.4583 0.772714 17.4458 0.74707 17.4202C0.721426 17.3945 0.708984 17.3634 0.708984 17.3333C0.708984 17.3031 0.721426 17.272 0.74707 17.2463C0.772714 17.2207 0.803837 17.2083 0.833984 17.2083Z"
                  fill="#7C7C7C" stroke="#7C7C7C" />
                <path
                  d="M10.0879 1.24731C10.1123 1.25119 10.1239 1.2561 10.124 1.2561L17.624 4.2561C17.6609 4.27093 17.7181 4.31213 17.7676 4.38501C17.8171 4.45796 17.835 4.52646 17.835 4.56665V7.33325C17.8349 7.51534 17.6831 7.66626 17.501 7.66626H2.50098C2.31896 7.66608 2.16804 7.51523 2.16797 7.33325V4.56665C2.16797 4.52651 2.18498 4.45786 2.23438 4.38501C2.28397 4.31197 2.34202 4.27086 2.37891 4.2561L9.87891 1.2561C9.8805 1.25558 9.89157 1.25089 9.91406 1.24731C9.93851 1.24344 9.96873 1.24147 10.001 1.24146C10.0332 1.24146 10.0634 1.24346 10.0879 1.24731ZM10.001 3.08325C9.03332 3.08343 8.25098 3.86555 8.25098 4.83325C8.25105 5.80089 9.03336 6.58308 10.001 6.58325C10.9687 6.58325 11.7509 5.801 11.751 4.83325C11.751 3.86544 10.9688 3.08325 10.001 3.08325Z"
                  fill="#7C7C7C" stroke="#7C7C7C" />
              </svg>


              Organization
            </div>
            {isOrganizationOpen ? (
              <ChevronDown className="h-4 w-4 " />
            ) : (
              <ChevronRight className="h-4 w-4 " />
            )}
          </Button>

          {isOrganizationOpen && (
            <div className="space-y-1">
              {organizationItems.map((item) => (
                <NavItem className={'ps-10 hover-gradient hover:text-white'} key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        <Separator className="my-2" />

        {/* Other Items */}
        <div className="space-y-1">
          {otherItems.map((item) => (
            <NavItem className={'flex gap-2'} key={item.id} item={item} />
          ))}
        </div>
      </CardContent>

      {/* Footer */}
      <div className="p-4 relative sm:relative md:fixed bottom-2 max-w-[260px]">
        <p className="text-xs text-gray-500 text-left">
          © All copy right reserved by scyne.com.au
        </p>
      </div>
    </div>
  )
}

export default Sidebar
