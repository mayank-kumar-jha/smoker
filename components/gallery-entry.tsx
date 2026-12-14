import {createRoot, hydrateRoot, type Root} from 'react-dom/client'
import Gallery from './gallery'
import type {Slide} from './ui/polaroid-line-carousel'

let mounted:{host:HTMLElement;root:Root;cleanup:()=>void}|undefined

window.SMOKERS_MOUNT_GALLERY=(scope:HTMLElement)=>{
 const host=scope.querySelector<HTMLElement>('.ss-gallery-mount')
 if(!host){mounted?.cleanup();mounted?.root.unmount();mounted=undefined;return}
 if(mounted?.host===host)return
 mounted?.cleanup();mounted?.root.unmount()
 const hasMarkup=!!host.querySelector('.pl-root')
 const slides:Slide[]=[...host.querySelectorAll(hasMarkup?'.pl-card':'figure')].map(card=>{
  const img=card.querySelector('img')
  return {
   image:img?.getAttribute('src')??undefined, srcSet:img?.getAttribute('srcset')??undefined,
   sizes:img?.getAttribute('sizes')??undefined, width:img?.getAttribute('width')??undefined,
   height:img?.getAttribute('height')??undefined,
   decoding:(img?.getAttribute('decoding')??undefined) as Slide['decoding'],
   title:card.querySelector('.pl-note, figcaption')?.textContent||'', alt:img?.alt||'',
  }
 })
 if(!slides.length)return
 const lang=scope.lang==='es'?'es':scope.lang==='ca'?'ca':'en'
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const view=()=> <Gallery slides={slides} lang={lang} motion={scope.dataset.motion!=='off'&&!reduced.matches}/>
 const root=hasMarkup?hydrateRoot(host,view()):createRoot(host)
 const render=()=>root.render(view())
 reduced.addEventListener('change',render);scope.addEventListener('smokers:motion',render)
 mounted={host,root,cleanup:()=>{reduced.removeEventListener('change',render);scope.removeEventListener('smokers:motion',render)}}
 if(!hasMarkup)render()
}

declare global {interface Window {SMOKERS_MOUNT_GALLERY:(scope:HTMLElement)=>void}}
