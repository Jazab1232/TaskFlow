import Image from "next/image"
import logo from '../../../public/logo.png'
import { Bell } from "lucide-react"
import { Input } from "../ui/input"
import { Separator } from "../ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { AccountMenu } from "./AccountMenu"
import Link from "next/link"

export function SiteHeader() {
    return (
        <header className="h-[60px] flex w-full fixed top-0 z-50 bg-white  shrink-0 items-center gap-2 border-b ">
            <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
                <Link href={'/dashboard'}>
                    <div className="flex gap-1 justify-center items-center cursor-pointer">
                        <Image
                            src={logo}
                            alt="logo"
                            height={30}
                        />
                        <p className="text-[24px] font-bold text-[#1E3A8A] italic">ORBIS</p>
                    </div>
                </Link>

                <div className="ml-auto flex items-center gap-2">
                    <Input
                        placeholder="Search..."
                        className="h-[35px] rounded-full bg-gray-50 outline-none" />

                    <Separator
                        orientation="vertical"
                        className="mx-2 data-[orientation=vertical]:h-4"
                    />

                    <Bell fill="#1E293B" size={32} />

                    <Separator
                        orientation="vertical"
                        className="mx-2 data-[orientation=vertical]:h-4"
                    />

                    <Avatar>
                        <AvatarImage src="https://ui-avatars.com/api/?name=Jazab+Ahmad&background=0D8ABC&color=fff&size=128" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>

                    <AccountMenu />

                </div>
            </div>
        </header>
    )
}
