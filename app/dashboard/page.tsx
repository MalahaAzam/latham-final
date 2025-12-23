"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { DashboardCards } from "@/components/ui/dashboard-cards"
import { QueueTable } from "@/components/ui/queue-table"

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

import data from "./data.json"

export default function Page() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "280px",
          "--header-height": "64px",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />

      <SidebarInset className="bg-gray-50">
        <SiteHeader />

        <main className="flex flex-1 flex-col gap-6 p-6">
          <DashboardCards />
          <QueueTable data={data} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
