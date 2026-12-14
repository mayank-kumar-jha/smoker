import { renderToString } from 'react-dom/server'
import DishOrbitCarousel from './ui/dish-orbit-carousel'
import Gallery from './gallery'
import { localizedDishes, type MenuLanguage } from './ui/menu-locales'
export const menuPages=Object.fromEntries((['es','ca','en'] as MenuLanguage[]).map(lang=>[lang,localizedDishes(lang)]))
export const markups=Object.fromEntries((['es','ca','en'] as MenuLanguage[]).map(lang=>[lang,menuPages[lang].map((_,index)=>renderToString(<DishOrbitCarousel dishes={menuPages[lang]} language={lang} initialIndex={index}/>))]))
export const markup=markups.en[0]

export const galleryMarkups=Object.fromEntries((['es','ca','en'] as MenuLanguage[]).map(lang=>[
 lang, renderToString(<Gallery lang={lang} motion={false} slides={menuPages[lang].map(d=>({image:d.image,title:d.label,alt:d.alt,width:'1100',height:'1100'}))}/>),
]))

export const flavourMarkups=Object.fromEntries((['es','ca','en'] as MenuLanguage[]).map(lang=>[lang,menuPages[lang].map(d=>renderToString(<DishOrbitCarousel dishes={[d]} language={lang}/>))]))
