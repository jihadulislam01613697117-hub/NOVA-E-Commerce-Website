import type {Metadata} from 'next';import './globals.css';import {Header,Footer,MouseEffects} from '@/components/SiteShell';import {Toaster} from 'sonner';
export const metadata:Metadata={title:'NOVA — Curated for Everyday',description:'Thoughtfully picked pieces for the way you live.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><MouseEffects/><Header/><main className="site-main">{children}</main><Footer/><Toaster position="bottom-right" richColors/></body></html>}
