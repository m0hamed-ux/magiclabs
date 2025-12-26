'use client'

import { cn } from "@/lib/utils"
import { PanelLeftClose, PanelLeft, House, Search, Box, LayoutGrid, Star, Users, FileText, Settings, HelpCircle, LogOut } from "lucide-react"
import Link from "next/link"
import { UserResource } from "@clerk/types"
import { SignOutButton } from "@clerk/nextjs"
import Image from "next/image"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


interface SideBarProps {
    isOpen: boolean
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
    userPlan: string
    user?: UserResource
}

interface TabItem {
    icon: React.ReactNode
    label: string
    href?: string
    onClick?: () => void
}

function SidebarSection({ 
    title, 
    tabs, 
    isOpen 
}: { 
    title?: string
    tabs: TabItem[]
    isOpen: boolean 
}) {
    return (
        <div className="flex flex-col gap-1">
            {title && (
                <div className={cn(
                    "px-2 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider",
                    "transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap",
                    isOpen ? "opacity-100 max-h-8" : "opacity-0"
                )}>
                    {title}
                </div>
            )}
            {tabs.map((tab, index) => (
                <SidebarItem key={index} tab={tab} isOpen={isOpen} />
            ))}
        </div>
    )
}

function SidebarItem({ tab, isOpen }: { tab: TabItem; isOpen: boolean }) {
    const content = (
        <>
            <span className="flex-shrink-0">{tab.icon}</span>
            <span className={cn(
                "transition-all duration-300 ease-in-out whitespace-nowrap overflow-hidden",
                isOpen ? "opacity-100 w-auto ml-3" : "opacity-0 w-0 ml-0"
            )}>
                {tab.label}
            </span>
        </>
    )

    const className = cn(
        "flex items-center h-9 px-2.5 rounded-lg w-full",
        "transition-all duration-200 ease-in-out",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "text-sm font-medium text-foreground/80"
    )

    if (tab.href) {
        return (
            <Link href={tab.href} className={className}>
                {content}
            </Link>
        )
    }

    return (
        <button onClick={tab.onClick} className={className}>
            {content}
        </button>
    )
}

function ProfilePopoverContent({user, subscription} : {user?: UserResource, subscription?: any}) {
    const bottomTabs: TabItem[] = [
        { icon: <Settings size={20} />, label: "Settings", href: "/settings" },
        { icon: <HelpCircle size={20} />, label: "Help", href: "/help" },
    ]
    return (
        <div>
            <div className="flex max-w-50 items-center gap-2 text-sm">
                <Image src={user?.imageUrl || "/default-avatar.png"} alt="User Avatar" width={32} height={32} className="rounded-full mb-2" />
                <span className="flex-1 font-medium truncate">{user?.fullName}</span>
                <span className={`text-xs p-1 rounded text-white ${subscription !== 'Pro' ? 'bg-yellow-500':'bg-blue-500'}`}>{subscription}</span>
            </div>
            <div className="flex items-center justify-between text-sm font-medium p-2 bg-gray-100 rounded">
                <span>Credits</span>
                <span>100</span>
            </div>
            {subscription === 'Free' && (
                <button className="bg-black text-white px-2 py-1 rounded mt-2 w-full hover:bg-gray-800 ">
                    Upgrade
                </button>
            )}
            <hr className="my-2"/>
            <div>
                {bottomTabs.map((tab, index) => (
                    <SidebarItem key={index} tab={tab} isOpen={true} />
                ))}
            </div>
            <hr className="my-2"/>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <button className="p-2 text-red-500 text-sm font-medium">
                        <LogOut size={20} className="inline mr-2"/>
                        <span>Sign Out</span>
                    </button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Confirm Sign Out</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to sign out?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                            <SignOutButton>
                                    Sign Out
                            </SignOutButton>
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}


export default function SideBar({ isOpen, setIsOpen, userPlan, user }: SideBarProps) {
    const homeTabs: TabItem[] = [
        { icon: <House size={20} />, label: "Home", href: "/" },
        { icon: <Search size={20} />, label: "Search", onClick: () => {} }
    ]

    const projectsTabs: TabItem[] = [
        { icon: <Box size={20} />, label: "Projects", href: "/projects" },
        { icon: <Star size={20} />, label: "Favorites", href: "/favorites" },
    ]

    const resourcesTabs: TabItem[] = [
        { icon: <LayoutGrid size={20} />, label: "Apps", href: "/apps" },
        { icon: <Users size={20} />, label: "Community", href: "/community" },
        { icon: <FileText size={20} />, label: "Blog", href: "/blog" },
    ]

    
    const userImage = user?.imageUrl || "/default-avatar.png";

    return (
        <aside className={cn(
            "h-screen border-r border-border bg-background",
            "flex flex-col",
            "transition-all duration-300 ease-in-out",
            isOpen ? "w-56" : "w-14"
        )}>
            {/* Header with toggle */}
            <div className="flex items-center justify-between p-3 border-b border-border">
                <div className={cn(
                    "font-semibold text-foreground transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap",
                    isOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
                )}>
                    MagicLabs
                </div>
                <button 
                    onClick={() => setIsOpen(!isOpen)} 
                    className={cn(
                        "p-2 rounded-lg transition-all duration-200 ease-in-out",
                        "hover:bg-accent hover:text-accent-foreground",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    )}
                    aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
                >
                    {isOpen ? <PanelLeftClose size={20} /> : <PanelLeft size={20} />}
                </button>
            </div>

            {/* Main navigation */}
            <nav className="flex-1 overflow-y-auto overflow-x-hidden p-2 space-y-6">
                <SidebarSection tabs={homeTabs} isOpen={isOpen} />
                <SidebarSection title="Projects" tabs={projectsTabs} isOpen={isOpen} />
                <SidebarSection title="Resources" tabs={resourcesTabs} isOpen={isOpen} />
            </nav>

            {/* Bottom section */}
            <div className="p-2 border-t border-border">
                <Popover>
                    <PopoverTrigger asChild>
                        <Image src={userImage} alt="User Avatar" width={32} height={32} className="rounded-full cursor-pointer mb-2" />
                    </PopoverTrigger>
                    <PopoverContent className="p-2 w-min">
                        <ProfilePopoverContent user={user!} subscription={userPlan} />
                    </PopoverContent>
                </Popover>
            </div>
        </aside>
    )
}