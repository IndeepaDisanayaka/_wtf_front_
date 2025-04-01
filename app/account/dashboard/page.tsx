'use client';
import Image from "next/image";
import {useState} from "react";
import '@/app/globals.css'
import Button from "@/app/components/elements/button";
export default function Dashboard(){

    const [isHightlited , setIsHightlited] = useState(false);

    return (
        <div className="flex flex-col gap-2 w-full">
            <div className="w-full flex flex-wrap sm:flex-row flex-col bg-grey gap-2 p-2">
                <div className="sm:w-2/6 p-2 justify-center flex-col flex w-full min-w-28 h-24 bg-white rounded-md">
                    <div className="flex justify-between">
                        <span className="text-sm">Total balance</span>
                        <Image src={'/icons/database.webp'} className="w-4 h-4" alt="status-logo" width={100} height={100} />
                    </div>
                    <span className="text-lg font-bold">$10.00</span>
                    <span className="text-sm">Lifetime</span>
                </div>
                <div className="sm:w-2/6 p-2 justify-center flex-col flex w-full min-w-28 h-24 bg-white rounded-md">
                    <div className="flex justify-between">
                        <span className="text-sm">Total balance</span>
                        <Image src={'/icons/database.webp'} className="w-4 h-4" alt="status-logo" width={100} height={100} />
                    </div>
                    <span className="text-lg font-bold">$10.00</span>
                    <span className="text-sm">Lifetime</span>
                </div>
                <div className="sm:w-2/6 p-2 justify-center flex-col flex w-full min-w-28 h-24 bg-white rounded-md">
                    <div className="flex justify-between">
                        <span className="text-sm">Total balance</span>
                        <Image src={'/icons/database.webp'} className="w-4 h-4" alt="status-logo" width={100} height={100} />
                    </div>
                    <span className="text-lg font-bold">$10.00</span>
                    <span className="text-sm">Lifetime</span>
                </div>
            </div>

            <div className="rounded-md flex w-full flex-col overflow-auto p-2" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }}>
                <div className="flex items-center gap-2 p-2">
                    <Button type={isHightlited?'DARK':'PURPLE'} onClick={()=>{setIsHightlited(!isHightlited)}} className={`text-xs flex justify-center items-center rounded-lg pl-2 pr-2 md:hidden`}>
                       ...
                    </Button>
                    <span className="text-lg font-bold">Recent Activities</span>
                </div>
                <table className="w-full">
                    <thead className="w-full">
                        <tr className="p-2" style={{ borderBottomWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }}>
                            <th className="text-sm max-md:hidden font-semibold text-start selection:bg-purple selection:text-white p-2">#</th>
                            <th className="text-sm max-md:hidden font-semibold text-start selection:bg-purple selection:text-white p-2">Type</th>
                            <th className="text-sm max-md:hidden font-semibold text-start selection:bg-purple selection:text-white p-2">Date&Time</th>
                            <th className="text-sm max-md:hidden font-semibold text-start selection:bg-purple selection:text-white p-2">Amount</th>
                            <th className="text-sm max-md:hidden font-semibold text-start selection:bg-purple selection:text-white p-2">Paied</th>
                            <th className="text-sm max-md:hidden font-semibold text-start selection:bg-purple selection:text-white p-2">Method</th>
                        </tr>
                    </thead>
                    <tbody className="w-fit">
                        {[...Array(50)].map((e, i) => (
                            <tr key={i} className="p-2 mt-2" style={{ borderBottomWidth: 1, borderStyle: 'solid', borderColor: 'var(--grey)' }}>
                                <td className={`text-xs font-light p-2 max-md:before:content-[attr(data-label)] max-md:before:font-bold font-mono ${isHightlited?'max-md:before:bg-smoothGreen':'max-md:before:text-black'}  max-md:block`} data-label="# : ">435345</td>
                                <td className={`text-xs font-light p-2 max-md:before:content-[attr(data-label)] max-md:before:font-bold font-mono ${isHightlited?'max-md:before:bg-smoothGreen':'max-md:before:text-black'}  max-md:block`} data-label="Type : ">Clicked Ad</td>
                                <td className={`text-xs font-light p-2 max-md:before:content-[attr(data-label)] max-md:before:font-bold font-mono ${isHightlited?'max-md:before:bg-smoothGreen':'max-md:before:text-black'}  max-md:block`} data-label="Date&Time : ">2025-01-01 12:00:00</td>
                                <td className={`text-xs font-light p-2 max-md:before:content-[attr(data-label)] max-md:before:font-bold font-mono ${isHightlited?'max-md:before:bg-smoothGreen':'max-md:before:text-black'}  max-md:block`} data-label="Amount : ">$120.00</td>
                                <td className={`text-xs font-light p-2 max-md:before:content-[attr(data-label)] max-md:before:font-bold font-mono ${isHightlited?'max-md:before:bg-smoothGreen':'max-md:before:text-black'}  max-md:block`} data-label="Paied : ">Yes</td>
                                <td className={`text-xs font-light p-2 max-md:before:content-[attr(data-label)] max-md:before:font-bold font-mono ${isHightlited?'max-md:before:bg-smoothGreen':'max-md:before:text-black'}  max-md:block`} data-label="Method : ">Coinbase</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
