'use client';
import Image from "next/image";
import Button from "./components/elements/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import Drage from "./components/programs/drag";
import Expander from "./components/elements/expander";
import P from "./components/elements/para";
export default function Home() {

  const [reviews, setReviews] = useState([]);
  const [liveTransitions, setLiveTransitions] = useState([]);

  const drag = new Drage();

  useEffect(() => {
    loadReviews();
    loadTransitions();
  }, [])
  const loadReviews = () => {
    const reviews: any = [
      {
        name: "John Doe",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 5,
        logo: "/profile.jpg",
      },
      {
        name: "Jane Doe",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
      {
        name: "Peter Jones",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 5,
        logo: "/profile.jpg",
      },
      {
        name: "Sarah Williams",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 3,
        logo: "/profile.jpg",
      },
      {
        name: "David Brown",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
      {
        name: "David Brown",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
      {
        name: "David Brown",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
      {
        name: "David Brown",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
      {
        name: "David Brown",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
      {
        name: "David Brown",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
      {
        name: "David Brown",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
      {
        name: "David Brown",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
      {
        name: "David Brown",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
        rating: 4,
        logo: "/profile.jpg",
      },
    ]
    setReviews(reviews)
  }
  const loadTransitions = () => {
    const transitions: any = [
      {
        name: "John Doe",
        description: "A new transition has been completed.",
        logo: "/profile.jpg",
        country: "USA",
        method: "binance",
        amount: "$120.00",
      },
      {
        name: "Jane Doe",
        description: "A new transition has been completed.",
        logo: "/profile.jpg",
        country: "UK",
        method: "coinbase",
        amount: "$100.00",
      },
      {
        name: "Peter Jones",
        description: "A new transition has been completed.",
        logo: "/profile.jpg",
        country: "USA",
        method: "fauectpay",
        amount: "$150.00",
      },
      {
        name: "Sarah Williams",
        description: "A new transition has been completed.",
        logo: "/profile.jpg",
        country: "Canada",
        method: "ff",
        amount: "$80.00",
      },
      {
        name: "David Brown",
        description: "A new transition has been completed.",
        logo: "/profile.jpg",
        country: "Australia",
        method: "codm",
        amount: "$200.00",
      }
    ]
    setLiveTransitions(transitions);
  }
  return (
    <div className="mt-6 flex flex-col items-center gap-4 w-full">
      <span className="sm:text-5xl text-3xl text-base-content font-semibold text-center">Hurry up, save your time and get ready to earn quickly.</span>
      <p className="text-sm text-center text-base-content w-5/6 font-sans text-black mt-2">
        Save your time and boost your income by clicking ads, completing tasks, and maximizing rewards. The faster you engage, the more you earn daily. Don't miss out start now!
      </p>
      <div className="flex gap-5 w-full justify-center">
        <Button className="w-36">Login</Button>
        <Button className="w-36" type="GREEN">Start Earn Now</Button>
      </div>
      <span className="text-lg text-center">There  are 5+ ways to withdraw your money.</span>
      <div className="flex sm:flex-row flex-wrap sm:gap-4 gap-2 mb-10 w-full justify-center">
        <Image className="object-contain items-center justify-center h-2/2" src={'/coinbase.webp'} width={100} height={100} alt="coinbase" />
        <Image className="object-contain items-center justify-center h-2/2" src={'/fauectpay.webp'} width={100} height={100} alt="fauectpay" />
        <Image className="object-contain items-center justify-center h-2/2" src={'/binance.webp'} width={100} height={100} alt="binance" />
        <Image className="object-contain items-center justify-center h-2/2" src={'/coc.webp'} width={100} height={100} alt="coc" />
        <Image className="object-contain items-center justify-center h-2/2" src={'/ff.webp'} width={100} height={100} alt="ff" />
        <Image className="object-contain items-center justify-center h-2/2" src={'/codm.webp'} width={100} height={100} alt="codm" />
      </div>
      <div className="flex sm:flex-row sm:gap-4 flex-wrap gap-1 w-full justify-center">
        <div className="bg-smoothGreen border-black border-t-8 border-r-8  selection:text-white flex flex-col justify-center p-4 h-40 min-w-fit sm:w-1/4 rounded-2xl">
          <span className="text-lg selection:bg-purple">Total</span>
          <span className="text-4xl selection:bg-purple font-semibold">$128.00</span>
          <span className="text-lg selection:bg-purple">This month</span>
        </div>
        <div className="bg-smoothGreen border-black border-t-8 border-r-8  selection:text-white flex flex-col justify-center p-4 h-40 min-w-fit sm:w-1/4 rounded-2xl">
          <span className="text-lg selection:bg-purple">Total</span>
          <span className="text-4xl selection:bg-purple font-semibold">$128.00</span>
          <span className="text-lg selection:bg-purple">This month</span>
        </div>
        <div className="bg-smoothGreen border-black border-t-8 border-r-8  selection:text-white flex flex-col justify-center p-4 h-40 min-w-fit sm:w-1/4 rounded-2xl">
          <span className="text-lg selection:bg-purple">Total</span>
          <span className="text-4xl selection:bg-purple font-semibold">$128.00</span>
          <span className="text-lg selection:bg-purple">This month</span>
        </div>
      </div>

      <div className="flex-row flex items-center  justify-stretch w-full p-8">
        <div className="sm:w-1/2 gap-2 flex flex-col">
          <span className="sm:text-4xl text-3xl font-semibold">What do you do to make money?</span>
          <p className="text-sm text-base-content sm:w-5/6 w-full font-sans text-black mt-2">Online earning can be done through daily bonuses, referrals, watching daily ads, completing tasks like surveys or micro-jobs, and link shortening. These simple methods can provide extra income without requiring special skills or expertise.</p>
          <div className="mt-5 pl-10">
            <li className="font-medium sm:text-lg text-sm">Daily bonus</li>
            <li className="font-medium sm:text-lg text-sm">Watching dily ads</li>
            <li className="font-medium sm:text-lg text-sm">Affiliate program ( invite your friends )</li>
            <li className="font-medium sm:text-lg text-sm">Completing offers ( legendary earnings )</li>
            <li className="font-medium sm:text-lg text-sm">Donating your reword balance</li>
            <li className="font-medium sm:text-lg text-sm">Link Shortings</li>
            <li className="font-medium sm:text-lg text-sm">Membership</li>
            <li className="font-medium sm:text-lg text-sm">Completing micro tasks</li>
            <li className="font-medium sm:text-lg text-sm">comming soon events</li>
            <li className="font-medium sm:text-lg text-sm w-fit underline" style={{ backgroundColor: 'var(--smooth-green)' }}><Link href={'#'} target="_blank">Estemated earning : $100</Link></li>
            <div className="flex flex-col mt-2 italic gap-2 ">
              <span className="font-medium text-xs">Join now and withdraw all your earnings to your favorite crypto wallets and games.</span>
              <Button type="GREEN">Get Started</Button>
            </div>
          </div>
        </div>
        <Image unoptimized={true} className="object-contain justify-center w-1/3  sm:block hidden" src={'/ghost.webp'} width={100} height={100} alt="coinbase" />
      </div>

      {/* slider */}
      <div ref={drag.getRef()}
        onMouseMove={drag.move}
        onMouseDown={drag.onDown}
        onMouseLeave={drag.onUp}
        onMouseUp={drag.onUp}  // Add TouchEnd for mobile support
        onTouchMove={drag.move}   // Add TouchMove for mobile support
        onTouchStart={drag.onDown}      // Add TouchStart for mobile support
        onTouchEnd={drag.onUp}
        className="select-none sm:justify-start justify-center items-center w-full flex overflow-hidden rounded-md bg-grey p-4">
        <div
          className="flex sm:gap-x-6 gap-x-4 ml-2 mr-2"
        >
          {reviews.map((data: any, index) => {
            const stars = []
            for (let index = 0; index < data.rating; index++)
              stars.push(<Image key={index} src={'/star.webp'} draggable={false} width={20} height={20} alt="rate" />);
            return (
              <button key={index} className="h-44 p-8 bg-white w-fit min-w-60 aspect-square rounded-md cursor-grab active:cursor-grabbing active:bg-smoothGreen transition-all duration-500 flex flex-col justify-center items-center">
                <Image className="w-14 h-14 rounded-full object-cover object-top" draggable={false} src={data.logo} width={100} height={100} alt="userlogo" />
                <span>{data.name}</span>
                <div className="flex justify-center items-end">
                  {stars}
                </div>
                <p className="text-xs font-sans">{data.description}</p>
              </button>
            )
          })}
        </div>
      </div>
      {/* live t & how to withdraw */}
      <div className="w-full flex justify-end">
        <span className="font-medium text-sm w-fit text-end underline" style={{ backgroundColor: 'var(--smooth-green)' }}><Link href={'#'} target="_blank">Write a review</Link></span>
      </div>
      <div className="w-full flex sm:flex-row flex-col-reverse gap-4 max-h-full justify-center">
        <div className="sm:w-1/2 flex flex-col gap-2">
          <Expander title="Is the contact section always active?">
            <P split={["Yes,", "large", "number", "of", "people", "contacting", "us."]}>Yes, we
              are always available to assist you with your questions. However, in some cases,
              there may be a slight delay due to the large number of people contacting us. </P>
          </Expander>
          <Expander title="Is it easy to earn money here?">
            <P split={["Of", "course,", "make", "money", "very", "easily.", "double", "wealth", "have", "accumulated."]}>Of course, you can make money here very easily. And in the future,
              there will be a way to double the wealth you have accumulated. </P>
          </Expander>
          <Expander title="Is this a scam or not?">
            <P split={["No", "way,", "email.", "previous", "users", "here.", "Contact", "reviews", "section", "here.", "leave", "a"]}>No way, you can hear from previous users here.
              Contact them via their email. And you can also leave a comment in the reviews section here. </P>
          </Expander>
          <Expander  title="Are our transactions secure?">
            <P split={["Yes,", "we", "keep", "all", "your", "transactions", "safe.", "unsuccessful", "transactions,", "please", "contact", "us."]}>
              Yes, we keep all your transactions safe. If you have any unsuccessful transactions, please contact us. </P>
          </Expander>
          <Expander title="What is person to person?">
            <P split={["Person", "to", "person", "donate", "ability", "your", "assets", "to", "another", "friend.", "helpful", "some", "situations."]}>
              Person to person is the ability to donate a portion of your assets to another friend. This can be helpful to you in some situations. </P>
          </Expander>
          <Expander title="What happens if the account is suspended?">
            <P split={["permanently", "suspend", "account.", "suspended", "notified", "by", "email.", "to", "Please", "contact", "us", "if", "you", "believe", "we", "have", "made", "a", "mistake."]}>
              We will not permanently suspend your account. If your account has already been suspended, you will be notified by email.
              Please contact us if you believe we have made a mistake. </P>
          </Expander>

          <Expander title="Can it be continued as a permanent job?">
            <P split={["Sorry,", "unfortunately", "there", "is", "no", "such", "at.", "the", "moment,", "system", "but", "we", "were", "planning", "to", "implement", "it", "in", "the", "future."]}>
              Sorry, unfortunately there is no such system at the moment, but we were planning to implement it in the future. </P>
          </Expander>
        </div>

        <div className="sm:w-1/2 gap-4">
          <span className="sm:text-4xl text-3xl font-semibold">FAQ's, withdrawals &  Person To Person.</span>
          <p className="mt-4 text-sm">Live transactions, including withdrawals and transfers, are displayed in real-time, ensuring transparency and efficiency in financial operations.</p>
          <div className="mt-10">
            <span className="text-lg font-bold">How to withdraw</span>
            <div className="flex flex-col gap-4 mt-5">
              <div className="flex gap-x-4 justify-start">
                <Image src={'/tick.webp'} className="object-contain w-3 h-3 aspect-square" alt="tick mark" width={20} height={20} unoptimized={true} />
                <span>Complete the minimum amount for withdrawal</span>
              </div>
              <div className="flex gap-x-4 justify-start">
                <Image src={'/tick.webp'} className="object-contain w-3 h-3 aspect-square" alt="tick mark" width={20} height={20} unoptimized={true} />
                <span>After completing the first task, fill in the details related to your withdrawal and press the 'send request' button.</span>
              </div>
              <div className="flex gap-x-4 justify-start">
                <Image src={'/tick.webp'} className="object-contain w-3 h-3 aspect-square" alt="tick mark" width={20} height={20} unoptimized={true} />
                <span>Finally, if you withdraw to an account like fauectpay or coinbase, you will receive the withdrawal immediately. Otherwise, it may take up to 48 hours.</span>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Button type="GREEN">Get Started</Button>
          </div>
        </div>
      </div>

<div className="flex flex-col items-center">
      <span className="text-lg text-center font-bold">Our top advertising patners</span>
      <p className="text-sm text-center text-base-content sm:w-5/6 w-full font-sans text-black mt-2">Our top advertising partners are industry leaders who help us deliver high-quality ads to the right audience. With their support, we ensure effective marketing strategies that drive engagement and growth.</p>
</div>
      <div className="flex sm:flex-row flex-wrap sm:gap-4 gap-2 mb-10 w-full justify-center">
        <Image className="object-contain items-center justify-center h-2/2" src={'/adsense.webp'} width={100} height={100} alt="coinbase" />
        <Image className="object-contain items-center justify-center h-2/2" src={'/adsterra.webp'} width={100} height={100} alt="fauectpay" />
        <Image className="object-contain items-center justify-center h-2/2" src={'/propiller.webp'} width={100} height={100} alt="fauectpay" />
      </div>

      <div className="w-full flex justify-center items-center flex-col mt-10">
        <div className="flex sm:flex-row justify-between items-center flex-col gap-5 w-full">
          <div className="flex flex-col gap-2 sm:w-2/3">
            <span className="text-lg font-bold">WTF</span>
            <span className="text-sm">Subscribe</span>
            <p className="text-sm w-2/2">Stay updated with our latest site news and exciting events! Subscribe to our newsletter using your email and never miss an update!</p>
            <div className="flex w-full items-center">
              <Image src={'/mail.webp'} alt="mail" className="w-5 h-5 -mr-8 z-10" width={20} height={20} />
              <input type="email" className="pr-28 pl-10 p-2 h-14 w-10/12 outline-none rounded-full border-solid" style={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--stroke)' }} placeholder="Enter your email" />
              <div className="-ml-28 flex p-2">
                <Button type="DARK">Subcribe</Button>
              </div>
            </div>
            <span className="font-medium text-sm w-fit">Please read our <Link href={'#'} className="underline bg-smoothGreen" target="_blank">terms & conditions</Link> before subscribing.</span>
          </div>
          <div className="flex w-full sm:justify-center gap-10">
            <div className="flex flex-col">
              <span className="text-lg font-bold">Withdraw Methods</span>
              <span>Coinbase</span>
              <span>Binance</span>
              <span>Fauectpay</span>
              <span>Clash of clans</span>
              <span>Call of duty</span>
              <span>Free fire</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold">Navigations</span>
              <span>Home</span>
              <span>Acount</span>
              <span>Contact</span>
              <span>Blogs</span>
            </div>
          </div>
        </div>
        <div className="w-full border-t-2 mt-4 flex sm:flex-row flex-col justify-between pt-2 items-center">
          <span className="text-sm font-sans">Copyright 2025 WTF. All Right Reserved</span>
          <div className="flex gap-2">
            <Link href={'#'} target="_blank"> <Image className="w-10 h-10 bg-smoothGreen rounded-full" alt="social-logo" width={100} height={100} src={'/icons/social/facebook.webp'} /></Link>
            <Link href={'#'} target="_blank"> <Image className="w-10 h-10 bg-smoothGreen rounded-full" alt="social-logo" width={100} height={100} src={'/icons/social/gmail.webp'} /></Link>
            <Link href={'#'} target="_blank"> <Image className="w-10 h-10 bg-smoothGreen rounded-full" alt="social-logo" width={100} height={100} src={'/icons/social/telegram.webp'} /></Link>
            <Link href={'#'} target="_blank"> <Image className="w-10 h-10 bg-smoothGreen rounded-full" alt="social-logo" width={100} height={100} src={'/icons/social/whatsapp.webp'} /></Link>
          </div>
        </div>
      </div>

    </div>

  );
}
