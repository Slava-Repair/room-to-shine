import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title:'קינטסוגי סטייל | אופנה, יצירה וקהילה',
 description:'מיזם האופנה של בתאל — נשים, יצירה וקהילה. לכל אישה מגיע מקום לזרוח.',
 icons:{icon:'/favicon.svg'},
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="he" dir="rtl"><head><script async src="https://www.googletagmanager.com/gtag/js?id=G-LFKBX0D4MZ" /><script dangerouslySetInnerHTML={{__html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-LFKBX0D4MZ');"}} /></head><body>{children}</body></html>}
