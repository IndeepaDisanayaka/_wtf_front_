'use client'
import Button from "@/app/components/elements/button";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ReadableDate from "@/app/components/programs/utc";

export function TimeStamp() {
    return (
        "Date : " + new ReadableDate(new Date()).getReadableDate()
    )
}

export default function WatchAds() {
    const [checked, setChecked] = useState<"COINBASE" | "BINANCE" | "FAUECTPAY" | "FREE FIRE" | "CALL OF DUTY" | "CLASH OF CLANS">("COINBASE")

    const paymentMethods = [
        {
            method: "COINBASE",
            min: "$120.00",
            url: "https://www.coinbase.com/",
            duration: "10 days",
        },
        {
            method: "BINANCE",
            min: "$20.00",
            url: "https://www.binance.com/",
            duration: "1H",
        },
        {
            method: "FAUECTPAY",
            min: "$50.00",
            url: "https://faucetpay.io/",
            duration: "3H",
        },
        {
            method: "FREE FIRE",
            min: "$190.00",
            url: "https://ff.garena.com/en",
            duration: "5 days",
        },
        {
            method: "CALL OF DUTY",
            min: "$550.00",
            url: "https://www.callofduty.com/",
            duration: "30 mins",
        },
        {
            method: "CLASH OF CLANS",
            min: "$300.00",
            url: "https://clashofclans.com/",
            duration: "150 days",
        }
    ]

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

            <div className="w-full flex items-center gap-4 flex-col md:flex-row">
                <div className="p-2 h-full flex flex-wrap sm:flex-col md:w-fit md:min-w-40 rounded-md w-full sm:gap-1" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }}>
                    {paymentMethods.map((item, index) => {
                        return (
                            <div key={index} className="max-sm:p-1 sm:w-full w-1/2">
                                <Button type={checked === item.method ? "DARK" : "PURPLE"}
                                    onClick={() => setChecked(item.method as any)}
                                    className={`flex text-xs sm:w-full w-full items-center rounded-md justify-center`}>
                                    {item.method}
                                </Button>
                            </div>
                        )
                    })}

                </div>
                <div className="w-full p-2 h-full flex flex-col rounded-md" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }}>
                    <span className="text-base font-bold uppercase">Selected method is <Link style={{ backgroundColor: 'var(--smooth-green)' }} href={paymentMethods.find(data => data.method === checked)?.url as string} onClick={() => window.open(paymentMethods.find(data => data.method === checked)?.url)} className="underline" target="_blank">{checked}</Link></span>
                    <span className="text-sm mt-2">Email : {'abc@gmail.com'}</span>
                    <span className="text-sm"><TimeStamp /></span>
                    <span className="text-sm">Confirmation : In {paymentMethods.find(data => data.method === checked)?.duration as string} Estemated</span>
                    <span className="text-sm">Total : $120.00</span>

                    <textarea name="" maxLength={500} className="outline-none p-2 text-sm resize-none rounded-md mt-2" placeholder="Description ( optional )" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }}></textarea>

                    <p className="text-xs mt-2">You must have $120 to withdraw via this method. We will review your message and consider your request. If everything is correct, we will fulfill your request. If something is wrong, you will receive the money you earned back to your account.</p>

                    <div className="flex justify-end">
                        <Button type="GREEN" className="rounded-md mt-2">Withdraw</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
