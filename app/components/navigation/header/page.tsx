'use client'
import Image from "next/image";
import Link from "next/link";
import Button from "../../elements/button";

export default function Header({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <>
            <div className="w-full p-2 flex gap-4 items-center sticky top-0 bg-white">

                <div className="w-2/6 flex justify-start items-center">
                    <Image src={'/webL.png'} unoptimized={true} alt="web-logo" width={10} height={10}
                        className="min-w-14 min-h-14" />
                </div>

                <div className="flex justify-between sm:w-3/6 w-4/6 gap-4 items-center text-black  text-sm font-medium">
                    <Link href={'#'} className="sm:text-sm text-xs">Home</Link>
                    <Link href={'#'} className="sm:text-sm text-xs">About</Link>
                    <Link href={'#'} className="sm:text-sm text-xs">Blog</Link>
                    <Link href={'#'} className="sm:text-sm text-xs">Contact</Link>
                </div>
                <div className="w-2/6 flex justify-end">
                    <Button type="GREEN" className="w-36">Get Started</Button>
                </div>
            </div>
            {children}
        </>
    )

}