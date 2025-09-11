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
      id: 'summary',
      label: 'Summary',
      // icon: BarChart3,
      path: '/summary',
      isActive: location.pathname === '/summary'
    },
    {
      id: 'my-timesheets',
      label: 'My Timesheets',
      // icon: BarChart3,
      path: '/my-timesheets',
      isActive: location.pathname === '/my-timesheets'
    },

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
      <div className="w-64 h-full rounded-none flex flex-col bg-white border-r-1 border-light">

        <div className={'border-b-1 border-light'}>
          <img className='cursor-pointer' onClick={() => navigate('/profile')} src="assets/img/logo-2.png"
               alt="scyne logo" width={300} height={300}/>
        </div>
        <CardContent className="flex-1 p-4 space-y-2">

          {/* My Skills Section */}
          <div className="space-y-1">
            {navigationItems.map((item) => (
                <NavItem className={'flex gap-2'} key={item.id} item={item}/>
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
                <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M8.75 2.89288C8.41855 2.8931 8.10073 3.02487 7.86636 3.25924C7.63199 3.49362 7.50022 3.81143 7.5 4.14288H12.5C12.5 3.81136 12.3683 3.49342 12.1339 3.259C11.8995 3.02458 11.5815 2.89288 11.25 2.89288H8.75ZM6.50583 3.04122C6.71179 2.62166 7.03124 2.26824 7.42792 2.02107C7.8246 1.77391 8.28262 1.64289 8.75 1.64288H11.25C11.7175 1.64273 12.1757 1.77368 12.5726 2.02085C12.9694 2.26803 13.289 2.62153 13.495 3.04122C13.9092 3.07622 14.3217 3.11788 14.7333 3.16622C15.9808 3.31038 16.875 4.38288 16.875 5.60705V16.6429C16.875 17.3059 16.6116 17.9418 16.1428 18.4107C15.6739 18.8795 15.038 19.1429 14.375 19.1429H5.625C4.96196 19.1429 4.32607 18.8795 3.85723 18.4107C3.38839 17.9418 3.125 17.3059 3.125 16.6429V5.60705C3.125 4.38205 4.01917 3.31038 5.26667 3.16538C5.6775 3.11788 6.09083 3.07705 6.50583 3.04122Z"
                        fill="#999999"/>
                </svg>


                Timesheets
              </div>
              {isOrganizationOpen ? (
                  <ChevronDown className="h-4 w-4 "/>
              ) : (
                  <ChevronRight className="h-4 w-4 "/>
              )}
            </Button>

            {isOrganizationOpen && (
                <div className="space-y-1">
                  {organizationItems.map((item) => (
                      <NavItem className={'ps-10 hover-gradient hover:text-white'} key={item.id} item={item}/>
                  ))}
                </div>
            )}
          </div>

          <Separator className="my-2"/>

          {/* Other Items */}
          <div className="space-y-1">
            {otherItems.map((item) => (
                <NavItem className={'flex gap-2'} key={item.id} item={item}/>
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
