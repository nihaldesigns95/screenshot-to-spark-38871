import { forwardRef, Suspense, useEffect, useImperativeHandle, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Lightformer } from '@react-three/drei';
import { type OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Vector3, type Group, BufferGeometry, Float32BufferAttribute } from 'three';
import { Earth } from './Earth';
import { Atmosphere } from './Atmosphere';
import { DestinationMarker } from './DestinationMarker';
import { latLonToPosition, clampDistance, MIN_DISTANCE, MAX_DISTANCE } from '@/lib/geography';
import type { Destination, GlobeHandle, ScenePalette } from '@/types/globe';
interface Props { destinations: Destination[]; selected: Destination | null; onSelect: (d: Destination) => void; onDeselect: () => void; autoRotate: boolean; reducedMotion: boolean; onManual: () => void; palette: ScenePalette; onReady: () => void; }
function ReadySignal({ onReady }: { onReady: () => void }) {
  const ready = useRef(false);
  useFrame(() => { if (!ready.current) { ready.current = true; onReady(); } });
  return null;
}
function Starfield() {
  const geometry = useMemo(() => {
    const g = new BufferGeometry(); const p: number[] = [];
    for(let i=0;i<180;i++){ const a=i*2.399963; const y=1-2*(i+.5)/180; const r=Math.sqrt(1-y*y);p.push(Math.cos(a)*r*35,y*35,Math.sin(a)*r*35); }
    g.setAttribute('position',new Float32BufferAttribute(p,3));return g;
  },[]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  return <points geometry={geometry}><pointsMaterial size={.045} transparent opacity={.42} sizeAttenuation /></points>;
}
const SceneContent = forwardRef<GlobeHandle,Props>(function SceneContent(props, ref) {
  const controls = useRef<OrbitControlsImpl>(null);
  const markers = useRef<Group>(null);
  const { camera, invalidate } = useThree();
  const focus = useRef<Vector3 | null>(null);
  const frame = useRef(0);
  useEffect(()=>{
    if(props.selected) { focus.current=new Vector3(...latLonToPosition(props.selected.latitude,props.selected.longitude,6.8)); invalidate(); }
  },[props.selected,invalidate]);
  useImperativeHandle(ref,()=>({
    zoom(direction){const distance=clampDistance(camera.position.length()*Math.exp(-direction*.16));focus.current=camera.position.clone().normalize().multiplyScalar(distance);invalidate();},
    reset(){focus.current=new Vector3(...latLonToPosition(12,90,7.1));invalidate();},
  }),[camera,invalidate]);
  useFrame((_,delta)=>{
    frame.current+=Math.min(delta,.05);
    if(focus.current){
      if(props.reducedMotion) camera.position.copy(focus.current);
      else camera.position.lerp(focus.current,1-Math.exp(-5*Math.min(delta,.05)));
      camera.lookAt(0,0,0);controls.current?.update();
      if(camera.position.distanceTo(focus.current)<.015) focus.current=null;
      invalidate();
    }
    if(!props.reducedMotion){
      markers.current?.children.forEach(group=>{const halo=group.getObjectByName('marker-halo');if(halo){const s=1+.12*Math.sin(frame.current*2);halo.scale.setScalar(s);}});
    }
  });
  return <>
    <ambientLight intensity={.7} />
    <directionalLight position={[-3,4,-8]} intensity={2.2} />
    <directionalLight position={[5,1,4]} intensity={.6} color={props.palette.atmosphere} />
    <Environment resolution={128}><Lightformer intensity={1} position={[0,5,-3]} scale={[10,10,1]} /><Lightformer intensity={.5} position={[5,0,0]} scale={[10,10,1]} /></Environment>
    <Starfield />
    <Suspense fallback={null}><Earth /><Atmosphere color={props.palette.atmosphere} /><group ref={markers}>{props.destinations.map(d=><DestinationMarker key={d.id} destination={d} selected={props.selected?.id===d.id} onSelect={props.onSelect} palette={props.palette} />)}</group><ReadySignal onReady={props.onReady}/></Suspense>
    <OrbitControls ref={controls} makeDefault enablePan={false} enableDamping dampingFactor={.065} rotateSpeed={.5} zoomSpeed={.6} minDistance={MIN_DISTANCE} maxDistance={MAX_DISTANCE} autoRotate={props.autoRotate && !props.reducedMotion && !focus.current} autoRotateSpeed={.45} onStart={()=>{focus.current=null;props.onManual();}} />
  </>;
});
const GlobeScene=forwardRef<GlobeHandle,Props>(function GlobeScene(props,ref){
  return <Canvas camera={{position:latLonToPosition(12,90,7.1),fov:40,near:.1,far:80}} dpr={[1,1.5]} frameloop={props.reducedMotion ? 'demand' : 'always'} gl={{antialias:true,alpha:true,powerPreference:'low-power'}} onPointerMissed={props.onDeselect} aria-label="Interactive Earth globe with destination markers"><SceneContent {...props} ref={ref} /></Canvas>;
});
export default GlobeScene;
