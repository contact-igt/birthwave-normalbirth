import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";
import { QuickActions } from "@/components/QuickActions";
import "./globals.css";

const metaPixelId = "1387940653303189";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Obstetrician Gynaecologist in Nungambakkam Chennai – The BirthWave",
  description:
    "The Birth Wave is a doctor-led obstetrics & gynaecology practice in Nungambakkam, Chennai, offering continuous care across pregnancy, birth and recovery.",
  icons: {
    icon: [
      { url: "/icon.png", sizes: "any" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${poppins.variable} h-full antialiased overflow-x-hidden max-w-full`}
    >
      <GoogleTagManager gtmId="GTM-PW4F5S6P" />
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=AW-18344316323"
        strategy="afterInteractive"
      />
      <Script id="google-ads-tag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'AW-18344316323');
        `}
      </Script>
      <Script
        id="microsoft-clarity"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "y5r953dsh1");
          `,
        }}
      />
      <Script
        id="openai-oaiq-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");
            oaiq("init",{pixelId:"79ZHjNA6GhTXtDFjbUV1dv",debug:true});
          `,
        }}
      />
      <body className="min-h-full flex flex-col bg-cream text-ink pb-24 xl:pb-0 overflow-x-hidden max-w-full relative">
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            (function (window, document) {
              if (window.fbq) return;
              var fbq = window.fbq = function () {
                if (fbq.callMethod) {
                  fbq.callMethod.apply(fbq, arguments);
                } else {
                  fbq.queue.push(arguments);
                }
              };
              window._fbq = window._fbq || fbq;
              fbq.push = fbq;
              fbq.loaded = true;
              fbq.version = '2.0';
              fbq.queue = [];

              var script = document.createElement('script');
              script.async = true;
              script.src = 'https://connect.facebook.net/en_US/fbevents.js';
              document.head.appendChild(script);
            })(window, document);
            window.fbq('init', '${metaPixelId}');
            window.fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PW4F5S6P"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
          {/* The tracking request uses the supplied 1×1 image URL directly. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
            width={1}
            height={1}
            alt=""
            style={{ display: "none" }}
          />
        </noscript>
        {children}
        <QuickActions />
      </body>
    </html>
  );
}
