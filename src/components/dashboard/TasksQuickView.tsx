import { Card } from "@/components/ui/card";
import { Button } from "../ui/button";
import { ListTodo, User } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

export default function TasksQuickView() {
    return (
        <Card className="text-[#0F172A] p-6 ">
            <p className="text-2xl font-bold">Today Tasks</p>
            <div className="flex gap-2">
                <Button className="bg-[#F8FAFC] border border-gray-200 text-[#64748B] hover:border-gray-400 hover:bg-gray-200 cursor-pointer">Kanban</Button>
                <Button className="bg-[#F8FAFC] border border-gray-200 text-[#64748B] hover:border-gray-400 hover:bg-gray-200 cursor-pointer">List</Button>
                <Button className="bg-[#F8FAFC] border border-gray-200 text-[#64748B] hover:border-gray-400 hover:bg-gray-200 cursor-pointer">Calendar</Button>
            </div>
            <Card className="px-4">
                <div className="flex gap-4 items-center border-b border-gray-100 pb-3">
                    <div className="flex gap-2 justify-start items-center flex-1">
                        <span className="w-8 h-8 flex items-center"><span className="w-6 h-6 rounded-[3px] bg-[#2563EB] flex justify-center items-center"><ListTodo strokeWidth={2} className="text-white" size={16} /></span></span>
                        <div className="flex flex-col justify-center text-[18px] font-medium">
                            <span className="">Client Discovery Call</span>
                            <div className="flex justify-start items-center">
                                <span className="w-5 h-5 rounded-[3px] flex justify-center items-center"><User fill="#5c5d5e" className="text-[#5c5d5e]" strokeWidth={2} size={16} /></span>
                                <span className="text-[14px] text-[#64748B] font-medium">Design Team</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-start items-center">
                        <span className="w-8 h-8 rounded-[3px] flex justify-center items-center"><User fill="#2563EB" className="text-[#2563EB]" strokeWidth={2} size={20} /></span>
                        <span className="text-[14px] text-[#64748B] font-medium">Jane Alpha</span>
                    </div>
                    <RadioGroup>
                        <RadioGroupItem
                            className="w-5 h-5"
                            value="single-option"
                            id="single-option"
                        />
                    </RadioGroup>
                </div>
                <div className="flex gap-4 items-center border-b border-gray-100 pb-3">
                    <div className="flex gap-2 justify-start items-center flex-1">
                        <span className="w-8 h-8 flex items-center"><span className="w-6 h-6 rounded-[3px] bg-[#2563EB] flex justify-center items-center"><ListTodo strokeWidth={2} className="text-white" size={16} /></span></span>
                        <div className="flex flex-col justify-center text-[18px] font-medium">
                            <span className="">Client Discovery Call</span>
                            <div className="flex justify-start items-center">
                                <span className="w-5 h-5 rounded-[3px] flex justify-center items-center"><User fill="#5c5d5e" className="text-[#5c5d5e]" strokeWidth={2} size={16} /></span>
                                <span className="text-[14px] text-[#64748B] font-medium">Design Team</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-start items-center">
                        <span className="w-8 h-8 rounded-[3px] flex justify-center items-center"><User fill="#2563EB" className="text-[#2563EB]" strokeWidth={2} size={20} /></span>
                        <span className="text-[14px] text-[#64748B] font-medium">Jane Alpha</span>
                    </div>
                    <RadioGroup>
                        <RadioGroupItem
                            className="w-5 h-5"
                            value="single-option"
                            id="single-option"
                        />
                    </RadioGroup>
                </div>
            </Card>
        </Card>
    );
}
