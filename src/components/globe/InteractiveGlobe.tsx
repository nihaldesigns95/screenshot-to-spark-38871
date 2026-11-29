import { lazy, Suspense, Component, useEffect, useState, forwardRef, type ReactNode } from 'react';
import type { Destination, GlobeHandle, ScenePalette } from '@/types/globe';
import { GlobeFallback } from './GlobeFallback';
const Scene=lazy(()=>import('./GlobeScene'));
class SceneBoundary extends Component<{children:ReactNode}, {failed:boolean}> {
  override state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  override render(){return this.state.failed ? <GlobeFallback/> : this.props.children;}
}
function sceneColor(style: CSSStyleDeclaration, name: string) {
  const c=document.createElement('canvas'); c.width=1;c.height=1;
  const ctx=c.getContext('2d');if(!ctx)return '#ffffff';
  ctx.fillStyle=style.getPropertyValue(name).trim();ctx.fillRect(0,0,1,1);const d=ctx.getImageData(0,0,1,1).data;
  return '#'+Array.from(d).slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join('');
}
export const InteractiveGlobe=forwardRef<GlobeHandle,{destinations:Destination[];selected:Destination|null;onSelect:(d:Destination)=>void;onDeselect:()=>void;autoRotate:boolean;onManual:()=>void;reducedMotion:boolean}>(function InteractiveGlobe(props,ref){
  const [palette,setPalette]=useState<ScenePalette|null>(null);
  const [supported,setSupported]=useState(true);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const canvas=document.createElement('canvas');
    const gl=canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    const disabled=new URLSearchParams(window.location.search).has('fallback');
    setSupported(Boolean(gl) && !disabled);gl?.getExtension('WEBGL_lose_context')?.loseContext();
    const style=getComputedStyle(document.documentElement);
    setPalette({coral:sceneColor(style,'--primary'),turquoise:sceneColor(style,'--turquoise'),atmosphere:sceneColor(style,'--atmosphere')});
    return ()=>{document.body.style.cursor='auto';};
  },[]);
  return <div className="globe-canvas" data-scene-ready={ready || !supported ? 'true' : undefined}>
    {supported && palette ? <SceneBoundary><Suspense fallback={<GlobeFallback loading/>}><Scene {...props} ref={ref} palette={palette} onReady={()=>setReady(true)} /></Suspense></SceneBoundary> : <GlobeFallback loading={supported} />}
  </div>;
});
