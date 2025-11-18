import { Card } from "@/components/ui/card";
import { Check, Info, User, Video } from "lucide-react";
import { Button } from "../ui/button";

export default function MeetingQuickView() {
    return (
        <Card className="text-[#0F172A] p-6 ">
            <p className="text-2xl font-bold">Upcoming Meetings</p>
            <div className="flex gap-2 items-center border-b border-gray-100 pb-3 ">
                <div className="flex gap-2 justify-start items-center flex-1">
                    <span className="w-8 h-8 flex items-center"><span className="w-6 h-6 rounded-[3px] bg-[#2563EB] flex justify-center items-center"><Check strokeWidth={4} className="text-white" size={16} /></span></span>
                    <span className="text-[18px] font-medium">Daily Standup</span>
                </div>
                <span className="font-medium">9:00 PM</span>
                <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] cursor-pointer">Join Now</Button>
            </div>

            <div className="flex gap-2 items-center border-b border-gray-100 pb-3">
                <div className="flex gap-2 justify-start items-center flex-1">
                    <span className="w-8 h-8 rounded-[3px] flex justify-center items-center"><Video fill="#2563EB" className="text-[#2563EB]" strokeWidth={2} size={28} /></span>
                    <div className="flex flex-col justify-center text-[18px] font-medium">
                        <span className="">Client Discovery Call</span>
                        <span className="text-[#3B82F6] hover:underline cursor-pointer hover:text-[#2563EB] text-[14px] font-normal">Project Alpha</span>
                    </div>
                </div>
                <span className="cursor-pointer"><Info size={24} className="text-[#64748B]" /></span>
            </div>

            <div className="flex gap-2 items-center">
                <div className="flex gap-2 justify-start items-center flex-1">
                    <span className="w-8 h-8 rounded-[3px] flex justify-center items-center"><User fill="#2563EB" className="text-[#2563EB]" strokeWidth={2} size={28} /></span>
                    <span className="text-[18px] font-medium">Jane Alpha</span>
                </div>
                <span className="cursor-pointer"><Info size={24} className="text-[#64748B]" /></span>
            </div>
            <div className="flex gap-2 items-center ">
                <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] cursor-pointer">Schedule New Meeting</Button>
            </div>
        </Card>
    );
}
