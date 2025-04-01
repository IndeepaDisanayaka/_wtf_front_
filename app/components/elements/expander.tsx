'use client';
import Image from "next/image";
import { ReactNode, useState } from "react";
import Button from "./button";
interface ExpanderProps {
    children: ReactNode;
    title: string;
}

export default function Expander({ children, title }: ExpanderProps) {

    const [isExpanded, setExpanded] = useState(false);

    return (
        <div className="w-full  rounded-md gap-2 flex flex-col">
            <div className="flex items-center justify-between ">
                <Button type="GREEN" className={`flex w-full text-start justify-between rounded-sm p-0 bg-white pl-0 pt-4 pb-4 pr-0 underline`} onClick={() => setExpanded(!isExpanded)}>
                    {title}
                    <Image src={'/icons/down.webp'} className="w-4 h-4" alt="status-logo" width={100} height={100} />
                </Button>
            </div>
            {isExpanded &&

                <div className="flex w-full justify-center">
                    <div className="w-11/12 flex justify-center hover:bg-smoothGreen p-2 rounded-md">
                        {children}
                    </div>
                </div>
            }
        </div>
    )

} 