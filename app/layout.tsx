import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";
import Header from "./components/navigation/header/page";
import Left from "./components/navigation/left/page";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
})
export const metadata: Metadata = {
  title: "WTF",
  icons: "favicon.ico",
  description: "Developed by Indeepa Disanayaka",
};
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathName: any = (await headers()).get("x-current-path") || "";
  const urls = ['/']
  return (
    <html lang="en">
      <body
        className={`${roboto.className} antialiased selection:bg-smoothGreen w-full flex justify-center p-5`}>
      {/* <AdBaner adSlot="425354" /> */}
      <div className={`flex ${urls.includes(pathName) ? 'flex-col' : 'flex-row'} items-center w-full max-w-6xl`}>
        {urls.includes(pathName) ?
          //navigation home
          <Header children={children} />
          :
          // navigation left
          <Left children={children} />
        }
      </div>
    </body>
    </html >
  );
}
