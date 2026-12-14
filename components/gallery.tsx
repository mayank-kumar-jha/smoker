import PolaroidLineCarousel, { type Slide } from './ui/polaroid-line-carousel'
import type { MenuLanguage } from './ui/menu-locales'

export default function Gallery({ slides, lang, motion }: { slides: Slide[]; lang: MenuLanguage; motion: boolean }) {
 const labels = {
  en: {region:'Smokers food gallery', previous:'Previous photo', next:'Next photo', position:'Photo', of:'of'},
  es: {region:'Galería de platos Smokers', previous:'Foto anterior', next:'Foto siguiente', position:'Foto', of:'de'},
  ca: {region:'Galeria de plats Smokers', previous:'Foto anterior', next:'Foto següent', position:'Foto', of:'de'},
 }[lang]

 return <PolaroidLineCarousel slides={slides} height="100%" cardWidth={340} sag={24}
  swing={motion ? 0.65 : 0} autoplay={motion ? 5500 : 0}
  background="transparent" ink="#3e1d0d" string="#9b6945"
  ariaLabel={labels.region} previousLabel={labels.previous} nextLabel={labels.next}
  positionLabel={(index, total, title) => <>{`${labels.position} ${index} ${labels.of} ${total}: `}<span>{title}</span></>} />
}
