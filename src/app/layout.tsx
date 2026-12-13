import "@/app/globals.css";
import { Lato } from "next/font/google";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en" translate="no">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Days+One&family=Dosis&family=Quicksand&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Dosis:wght@600&display=swap"
          rel="stylesheet"
        />



<link
  rel="preconnect"
  href="https://fonts.googleapis.com"
/>
<link
  rel="preconnect"
  href="https://fonts.gstatic.com"
  crossOrigin="anonymous"
/>
<link
  href="https://fonts.googleapis.com/css2?family=Rufina:wght@400;700&family=Arbutus+Slab&family=Caudex:wght@400;700&family=Bellefair&family=IM+Fell+English&family=Inria+Serif:wght@400;700&family=Adamina&family=Darker+Grotesque:wght@400;500;600;700&family=Ovo&family=Castoro&family=Besley:wght@400;500;600;700&family=Alice&family=Mate:wght@400;700&family=Julius+Sans+One&family=Italiana&family=Noto+Serif+Display:wght@400;500;600;700&family=Vidaloka&family=Libre+Bodoni:wght@400;500;600;700&family=Volkhov:wght@400;700&family=Raleway+Dots&family=Cinzel+Decorative:wght@400;700&family=GFS+Didot&family=Gilda+Display&family=Sen:wght@400;500;700&family=Unna:wght@400;700&family=Arsenal:wght@400;700&family=Poiret+One&family=Gelasio:wght@400;500;600;700&family=Kumbh+Sans:wght@400;500;600;700&family=Philosopher:wght@400;700&family=Headland+One&family=Prata&family=Literata:wght@400;500;600;700&family=Cormorant:wght@400;500;600;700&family=Source+Serif+4:wght@400;500;600;700&family=Instrument+Serif&family=PT+Serif:wght@400;700&family=Crimson+Text:wght@400;600;700&family=Newsreader:wght@400;500;600;700&family=Cormorant+Garamond:wght@400;500;600;700&family=Quicksand:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>


      </head>

      <body className={`${lato.className} bg-white text-[#2b2b2b]`} suppressHydrationWarning>
      {children}</body>
    </html>
  );
}