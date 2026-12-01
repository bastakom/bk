import type { Metadata } from "next";
import Script from "next/script";
import { storyblokInit, apiPlugin } from "@storyblok/react/rsc";
import "./globals.css";
import "./font.css";
import StoryblokProvider from "@/components/StoryblokProvider";
import { ThemeProvider } from "./[lang]/components/ThemeProvid/theme-provider";

storyblokInit({
  accessToken: "faVE0ToH7Y41wHZy0uSt3Qtt",
  use: [apiPlugin],
  apiOptions: {
    region: "eu",
  },
});

export const metadata: Metadata = {
  title: "Bästa Kompisar - Fullservice- och filmproduktionsbyrå i Malmö",
  description:
    "Kreativ reklambyrå och produktionsbolag i Malmö. Filmproduktion, content och digital kommunikation med fokus på affärsnytta och effekt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <StoryblokProvider>
      <html lang="sv">
        <body>
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-SN84VWEW1G"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-SN84VWEW1G');
            `}
          </Script>

          <Script id="openai-pixel" strategy="afterInteractive">
            {`
              !function(w,d,s,u){
                if(w.oaiq)return;
                var q=function(){q.q.push(arguments)};
                q.q=[];
                w.oaiq=q;
                var j=d.createElement(s);
                j.async=1;
                j.src=u;
                var f=d.getElementsByTagName(s)[0];
                f.parentNode.insertBefore(j,f);
              }(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");

              oaiq("init", {
                pixelId: "544P47XwmPxaqxhJcm4iSG"
              });
            `}
          </Script>

          <ThemeProvider defaultTheme="light" attribute="class">
            {children}
          </ThemeProvider>
        </body>
      </html>
    </StoryblokProvider>
  );
}
