import { useState, useMemo } from 'react';
import { Html } from '@react-three/drei';
import { Vector3, Quaternion, DoubleSide } from 'three';
import { latLonToPosition } from '@/lib/geography';
import type { Destination, ScenePalette } from '@/types/globe';
export function DestinationMarker({ destination, selected, onSelect, palette }: { destination: Destination; selected: boolean; onSelect: (d: Destination) => void; palette: ScenePalette }) {
  const [hovered, setHovered] = useState(false);
  const position = useMemo(() => latLonToPosition(destination.latitude, destination.longitude, 2.035), [destination]);
  const quaternion = useMemo(() => new Quaternion().setFromUnitVectors(new Vector3(0,0,1), new Vector3(...position).normalize()), [position]);
  const color = selected ? palette.coral : palette.turquoise;
  return <group position={position} quaternion={quaternion}>
    <mesh onPointerOver={e => { e.stopPropagation(); setHovered(true); document.body.style.cursor='pointer'; }} onPointerOut={() => {setHovered(false);document.body.style.cursor='auto';}} onClick={e=>{e.stopPropagation(); onSelect(destination);}}>
      <sphereGeometry args={[selected ? .05 : hovered ? .042 : .028, 12, 12]} /><meshBasicMaterial color={color} />
    </mesh>
    <mesh name="marker-halo" scale={selected ? 1.5 : 1} raycast={() => {}}><ringGeometry args={[.047,.055,32]} /><meshBasicMaterial color={color} transparent opacity={selected ? .9 : .4} side={DoubleSide} depthWrite={false} /></mesh>
    {(hovered || selected) && <Html position={[0,.11,.03]} center occlude distanceFactor={7} style={{pointerEvents:'none'}}><div className={`marker-tooltip ${selected ? 'is-selected' : ''}`}>{destination.name}<span>{destination.country}</span></div></Html>}
  </group>;
}
