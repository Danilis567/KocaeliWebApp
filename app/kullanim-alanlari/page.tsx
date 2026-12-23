import type { Metadata } from 'next';
import SitePage from '../site';
export const metadata:Metadata={title:'Kullanım Alanları — Kocaelikart',description:'Otobüs, tramvay, deniz ulaşımı ve KOBİS. Kocaelikart ile şehrin kullanım alanlarını keşfet.'};
export default function Page(){return <SitePage page="places"/>;}
