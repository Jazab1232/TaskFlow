"use client"

import * as React from "react"
import {
  IconChartBar,
  IconDashboard,
  IconFolder,
  IconListDetails,
  IconUsers,
} from "@tabler/icons-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: IconDashboard,
    },
    {
      title: "Tasks",
      url: "#",
      icon: IconListDetails,
    },
    {
      title: "Chats",
      url: "#",
      icon: IconListDetails,
    },
    {
      title: "Teams",
      url: "#",
      icon: IconChartBar,
    },
    {
      title: "Meetings",
      url: "#",
      icon: IconFolder,
    },
    {
      title: "Settings",
      url: "#",
      icon: IconUsers,
    },
  ],

}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar className="w-[100px] bg-[#1E3A8A] text-white" collapsible="offcanvas" {...props}>
      <SidebarHeader className="bg-[#1E3A8A]">
        <SidebarMenu className="bg-[#1E3A8A]">
          <SidebarMenuItem className="bg-[#1E3A8A]">
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <a href="#">
                <span className="text-base font-semibold">TaskFlow</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="bg-[#1E3A8A]">
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter className="hidden">
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
