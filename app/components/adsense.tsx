'use client'
import { useEffect } from "react";

export default function AdBaner({ adSlot }: { adSlot: string }) {
  useEffect(() => {
    try {
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch (e) {
      console.error("AdSense Error:", e);
    }
  }, []);

  return (
      <div>
        <ins
          className="adsbygoogle"
          style={{ display: "block", minWidth: "250px", width: "100%", height: "90px",background:'black' }} // Ensures the ad has size
          data-ad-client="ca-pub-8745849919720587"
          data-ad-slot={adSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
      </div>
  );
}
