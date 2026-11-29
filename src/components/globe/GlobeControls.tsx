import { Plus, Minus, RotateCcw, Play, Pause, Maximize, Minimize } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { GlobeHandle } from '@/types/globe';
import type { RefObject } from 'react';
export function GlobeControls({ globe, autoRotate, onAutoRotate, fullscreen, onFullscreen }: {globe:RefObject<GlobeHandle|null>;autoRotate:boolean;onAutoRotate:()=>void;fullscreen:boolean;onFullscreen:()=>void}) {
  return <div className="globe-controls">
    <Button variant="ghost" size="icon" title="Zoom in" aria-label="Zoom in" onClick={()=>globe.current?.zoom(1)}><Plus/></Button>
    <Button variant="ghost" size="icon" title="Zoom out" aria-label="Zoom out" onClick={()=>globe.current?.zoom(-1)}><Minus/></Button>
    <span className="control-divider"/>
    <Button variant="ghost" size="icon" title="Reset view" aria-label="Reset view" onClick={()=>globe.current?.reset()}><RotateCcw/></Button>
    <Button variant="ghost" size="icon" title={autoRotate?'Pause rotation':'Auto rotate'} aria-label="Auto rotate" aria-pressed={autoRotate} onClick={onAutoRotate}>{autoRotate?<Pause/>:<Play/>}</Button>
    <Button variant="ghost" size="icon" title={fullscreen?'Exit fullscreen':'Fullscreen'} aria-label={fullscreen?'Exit fullscreen':'Fullscreen'} onClick={onFullscreen}>{fullscreen?<Minimize/>:<Maximize/>}</Button>
  </div>;
}
