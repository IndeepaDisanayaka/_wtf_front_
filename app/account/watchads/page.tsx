import Button from "@/app/components/elements/button";
import Image from "next/image";

export default function WatchAds() {
    return (
        <div className="flex flex-col gap-2 w-full">
            <div className="">
                <span className="font-bold text-sm">Policies</span>
                <p className="text-xs">We do not create every ad you see, and if there
                    are any things like inappropriate or offensive
                    content, we ask that you report the ad to us immediately.
                    You will only be able to view one commercial ad once and will not be able
                    to earn money by viewing more than that.</p>
            </div>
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
            <div className="w-full flex flex-wrap sm:flex-row flex-col gap-2">
                <div className="rounded-md gap-2 p-2 md:w-2/6 w-full flex flex-col" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }}>
                    <div className="flex justify-between font-bold">#59864565</div>
                    <div className="flex justify-between text-xs">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut, dolore eum.</div>
                    <div className="flex flex-col">
                        <span className="text-sm">Reword : 10.00</span >
                        <span className="text-sm">Duration : 2min</span >
                    </div>
                    <Button type="DARK" className="w-full font-normal">Watch</Button>
                </div>


                <div className="rounded-md gap-2 p-2 flex flex-col md:w-2/6 w-full" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }}>
                    <div className="flex justify-between font-bold">#59864565</div>
                    <div className="flex justify-between text-xs">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut, dolore eum.</div>
                    <div className="flex flex-col">
                        <span className="text-sm">Reword : 10.00</span >
                        <span className="text-sm">Duration : 2min</span >
                    </div>
                    <Button type="DARK" className="w-full font-normal">Watch</Button>
                </div>
            </div>
        </div>
    )
}