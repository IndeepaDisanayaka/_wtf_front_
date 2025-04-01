'use client'
import Link from "next/link"
import Button from "../../elements/button"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function Left({ children }: { children: React.ReactNode }) {
    const pathName = usePathname();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(true);

    useEffect(() => setLoading(false), [pathName])


    const [isCopied, setCopied] = useState<[boolean, string]>([false, ""]);

    function clipboard(text: string) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text);
            setCopied([true, ""]);
            setTimeout(() => {
                setCopied([false, ""]);
            }, 2000);
        } else {
            alert('Sory... this browser not support clipboard');
            setCopied([true, text]);
        }
    }


    return (
        <div className="flex gap-4 w-full">
            <div className="gap-y-4 flex flex-col h-fit sticky top-5">
                <Image src={'/webL.png'} alt="web-logo" width={60} height={60} />
                <div className="p-2 w-full flex flex-col justify-center gap-1 items-center rounded-md" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }}>
                    <Button type={status ? "PURPLE" : "DARK"} className={` w-10 flex justify-center items-center h-10 pr-0 pl-0 rounded-lg sm:hidden`} onClick={() => { setStatus(!status); }}>
                        <Image src={status ? '/icons/unexpand.webp' : '/icons/expand.webp'} className="min-w-3 h-3 object-cover" width={100} height={100} alt="status-bar-handler-icon" />
                    </Button>
                    <Link href={'/account/dashboard'} aria-disabled={loading} onClick={() => setLoading(true)}>
                        <Button type={pathName === "/account/dashboard" ? "GREEN" : "WHITE"} className="rounded-lg w-10 h-10 flex items-center justify-center">
                            <Image unoptimized={true} src={'/icons/dashboard.webp'} alt="dashboard-icon" className="object-cover min-w-10 min-h-10" width={100} height={100} />
                        </Button>
                    </Link>

                    <Link href={'/account/watchads'} onClick={() => setLoading(true)}>
                        <Button type={pathName === "/account/watchads" ? "GREEN" : "WHITE"} className="w-10 h-10 rounded-lg flex items-center justify-center">
                            <Image unoptimized={true} src={'/icons/click.webp'} alt="dashboard-icon" className="object-cover  min-w-10 min-h-10 rounded-full" width={100} height={100} />
                        </Button>
                    </Link>

                    <Link href={'/account/payout'} onClick={() => setLoading(true)}>
                        <Button type={pathName === "/account/payout" ? "GREEN" : "WHITE"} className="w-10 h-10 rounded-lg flex items-center justify-center">
                            <Image unoptimized={true} src={'/icons/payout.webp'} alt="dashboard-icon" className="object-cover  min-w-10 min-h-10 rounded-full" width={100} height={100} />
                        </Button>
                    </Link>

                    <Link href={'/account/play'} onClick={() => setLoading(true)}>
                        <Button disabled={true} type={pathName === "/account/play" ? "GREEN" : "WHITE"} className="w-10 h-10 rounded-lg flex items-center justify-center">
                            <Image unoptimized={true} src={'/icons/play.webp'} alt="dashboard-icon" className="object-cover min-w-10 min-h-10 rounded-full" width={100} height={100} />
                        </Button>
                    </Link>

                    <Link href={'/account/settings'} onClick={() => setLoading(true)}>
                        <Button type={pathName === "/account/settings" ? "GREEN" : "WHITE"} className="w-10 h-10 rounded-lg flex items-center justify-center">
                            <Image unoptimized={true} src={'/icons/setting.webp'} alt="dashboard-icon" className="object-cover min-w-10 min-h-10 rounded-full" width={100} height={100} />
                        </Button>
                    </Link>

                    <Link href={'/account/tasks'} onClick={() => setLoading(true)}>
                        <Button type={pathName === "/account/tasks" ? "GREEN" : "WHITE"} className="w-10 h-10 rounded-lg flex items-center justify-center">
                            <Image unoptimized={true} src={'/icons/tasks.webp'} alt="dashboard-icon" className="object-cover  min-w-10 min-h-10 rounded-full" width={100} height={100} />
                        </Button>
                    </Link>

                    <Link href={'/account/idea'} onClick={() => setLoading(true)}>
                        <Button type={pathName === "/account/idea" ? "GREEN" : "WHITE"} className="w-10 h-10 rounded-lg flex items-center justify-center">
                            <Image unoptimized={true} src={'/icons/idea.webp'} alt="dashboard-icon" className="object-cover min-w-10 min-h-10 rounded-full" width={100} height={100} />
                        </Button>
                    </Link>

                    <Link href={'/account/logout'} onClick={() => setLoading(true)}>
                        <Button type={pathName === "/account/logout" ? "GREEN" : "WHITE"} className="w-10 h-10 rounded-lg flex items-center justify-center">
                            <Image unoptimized={true} src={'/icons/logout.webp'} alt="dashboard-icon" className="object-cover min-w-10 min-h-10 rounded-full" width={100} height={100} />
                        </Button>
                    </Link>

                    <Button type={"WHITE"} disabled className="w-10 h-10 rounded-lg flex items-center justify-center">
                        <Image unoptimized={true} src={'/icons/loading.webp'} alt="dashboard-icon" className={`${loading ? 'animate-spin ease-linear duration-500' : ''} object-contain  min-w-4 min-h-4 rounded-full`} width={100} height={100} />
                    </Button>
                </div>
            </div>
            {/* live transitions & daily bonus */}
            <div className="flex flex-col w-full gap-2">

                <span className="sm:text-5xl text-3xl">Welcome Back, Lily</span>
                <p className="text-xs font-sans sm:w-fit w-full text-base-content">Lily, enjoy endless earnings and growth opportunities with our growing rewards. Share this journey with friends for more earnings and fun.</p>

                <div className="flex w-full sm:flex-row flex-col gap-2">
                    <div className={`w-full sm:max-w-64 sm:flex h-fit flex-col gap-y-2 sm:sticky sm:top-5 rounded-md p-4 ${status ? '' : 'hidden'}`} style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }} >
                        <div className="w-full flex flex-col gap-2 items-center sm:items-start">
                            <span className="text-base font-bold w-full">Next Bonus In</span>
                            <div className="flex gap-4  justify-center w-full items-center">
                                {/* live action */}
                                <span className="font-bold text-2xl">10 : 00 : 00</span>
                                <Image src={'/icons/gift.webp'} alt="gift image" className="w-5 h-5" width={50} height={50} />
                            </div>
                            <Button type="GREEN" className="rounded-md font-bold w-full">Collect</Button>
                        </div>
                        {/* balance */}
                        <div className="w-full flex flex-col gap-2 items-center sm:items-start">
                            <span className="text-base font-bold w-full">Account Tasks</span>
                            <div className="flex flex-col w-full items-start">
                                <span className="text-xs">Balance for withdraw</span>
                                <div className="w-full rounded-full" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--grey)' }} >
                                    <div className="h-full p-1 rounded-full transition-all duration-500 bg-smoothGreen" style={{ width: '70%' }}></div>
                                </div>
                                <span className="text-xs text-end w-full">15000/20000</span>
                            </div>
                            <div className="flex flex-col w-full items-start">
                                <span className="text-xs">Watched Ads</span>
                                <div className="w-full rounded-full" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--grey)' }} >
                                    <div className="h-full p-1 rounded-full transition-all duration-500 bg-smoothGreen" style={{ width: '75%' }}></div>
                                </div>
                                <span className="text-xs text-end w-full">15/20</span>
                            </div>
                            <div className="flex flex-col w-full items-start">
                                <span className="text-xs">Completed Shortlinks</span>
                                <div className="w-full rounded-full" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--grey)' }} >
                                    <div className="h-full p-1 rounded-full transition-all duration-500 bg-smoothGreen" style={{ width: '50%' }}></div>
                                </div>
                                <span className="text-xs text-end w-full">15/30</span>
                            </div>
                            <div className="flex  w-full items-center justify-between gap-2">
                                <Button type={isCopied[0] ? "DARK" : "PURPLE"} disabled={isCopied[0]} onClick={() => clipboard("www.winthefuture.com/account/create?ref=lily2025")} className="rounded-md font-bold w-full text-xs">{isCopied[0] ? "Copied" : "Copy Referral Link"}</Button>
                                <Button type="GREEN" className="rounded-md font-bold w-1/3 text-xs">Help</Button>
                            </div>
                            <span className={`text-xs ${isCopied[1] !== "" ? 'block' : 'hidden'}`}>My Referral Link : {isCopied[1]}</span>
                        </div>
                        {/* live transitions */}
                        <div className="w-full flex flex-col gap-2 mt-2">
                            <span className="text-base font-bold w-full">My Referrals</span>
                            <div className="flex flex-wrap w-full gap-2 justify-center">
                                <Link href={`mailto:lily@gmail.com`}>
                                    <Button type="GREEN" className="flex select-none flex-col items-center justify-center p-2 rounded-md">
                                        <Image draggable={false} src={'/profile.jpg'} className="rounded-full object-cover object-top aspect-square w-8 h-8" alt="profilelogo" width={40} height={40} />
                                        <span className="text-xs max-w-16 overflow-hidden">LK</span>
                                        <span className="text-xs max-w-16 overflow-hidden whitespace-nowrap">Lily Andriana</span>
                                        <span className="text-xs max-w-16 overflow-hidden">+$1.00</span>
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    )

}