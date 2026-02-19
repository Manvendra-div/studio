'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AlertTriangle,
  BarChart2,
  Camera,
  ClipboardList,
  Clock,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Icons } from '../icons';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/students', icon: Users, label: 'Students' },
  { href: '/attendance/mark', icon: Camera, label: 'Mark Attendance', badge: 'LIVE' },
  { href: '/attendance/records', icon: ClipboardList, label: 'Attendance Records' },
  { href: '/reports', icon: BarChart2, label: 'Reports' },
  { href: '/sessions', icon: Clock, label: 'Sessions' },
  { href: '/unknown-faces', icon: AlertTriangle, label: 'Unknown Faces', alertCount: 3 },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const unknownFacesCount = 3; // Placeholder

  return (
    <Sidebar
        variant="sidebar"
        collapsible="icon"
        className="group-data-[variant=sidebar]:w-[260px] border-r"
      >
      <SidebarHeader className="h-20 p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Icons.logo className="h-8 w-8 text-primary group-data-[collapsible=icon]:h-6 group-data-[collapsible=icon]:w-6" />
          <span className="text-xl font-bold tracking-tight text-foreground group-data-[collapsible=icon]:hidden">
            VISIOATTEND
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="flex-1 p-4">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge variant="destructive" className="ml-auto animate-pulse">
                      {item.badge}
                    </Badge>
                  )}
                  {item.alertCount && unknownFacesCount > 0 && (
                     <Badge variant="default" className="ml-auto bg-amber-500 hover:bg-amber-500/80">
                        {unknownFacesCount}
                    </Badge>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <Separator className="my-2 bg-sidebar-border" />
        <div className="flex items-center gap-3 p-2 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center">
            <Avatar className="h-10 w-10">
                <AvatarImage src="https://picsum.photos/seed/10/100/100" />
                <AvatarFallback>AD</AvatarFallback>
            </Avatar>
            <div className="group-data-[collapsible=icon]:hidden">
                <p className="font-semibold text-sm text-sidebar-foreground">Admin User</p>
                <Badge variant="outline" className="text-xs">Admin</Badge>
            </div>
        </div>
        <SidebarMenuButton tooltip={{ children: 'Logout' }} asChild>
          <Link href="/login">
            <LogOut className="h-5 w-5" />
            <span className="group-data-[collapsible=icon]:hidden">Logout</span>
          </Link>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
