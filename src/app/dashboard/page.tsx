import { DataTable } from "@/components/data-table"
import data from "./data.json"
import { Card } from "@/components/ui/card"
import { CalendarCheck, CalendarDays, ClipboardCheck } from "lucide-react"
import OverviewCard from "@/components/dashboard/OverviewCard"

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-2 py-4 md:gap-6 md:py-6 px-4 ">
      <div className="flex-1 grid grid-cols-2">
        <Card className="text-[#0F172A] p-6">
          <p className="text-2xl font-bold">Quick Overview</p>

          <div className="grid grid-cols-3 gap-5">
            <OverviewCard
              icon={
                <span className="bg-[#1E3A8A] h-8 w-8 rounded-full flex justify-center items-center">
                  <CalendarCheck color="#fff" size={16} />
                </span>
              }
              title="Active Tasks"
              value={17}
              line1="Completed"
              line1Value={2}
              line2="New tasks today"
              line2Value={5}
              line2Color="#16A34A"
            />

            <OverviewCard
              icon={
                <span className="bg-[#16A34A] h-8 w-8 rounded-full flex justify-center items-center">
                  <ClipboardCheck color="#fff" size={16} />
                </span>
              }
              title="Today's Tasks"
              value={7}
              line1="Pending"
              line1Value={5}
              line1Color="#DC2626"
              line2="Completed"
              line2Value={2}
              line2Color="#16A34A"
            />

            <OverviewCard
              icon={
                <span className="bg-[#3B82F6] h-8 w-8 rounded-full flex justify-center items-center">
                  <CalendarDays color="#fff" size={16} />
                </span>
              }
              title="Today Meetings"
              value={3}
              line1="Next at"
              line1Value="10:00 AM"
            />
          </div>
        </Card>

        <div></div>
      </div>
      <DataTable data={data} />
    </div>
  )
}
