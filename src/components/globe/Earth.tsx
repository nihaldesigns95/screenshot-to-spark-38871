import { useTexture } from '@react-three/drei';
import { SRGBColorSpace } from 'three';
import earthAsset from '@/assets/earth.jpg.asset.json';
import cloudAsset from '@/assets/clouds.png.asset.json';
export function Earth() {
  const [earth, clouds] = useTexture([earthAsset.url, cloudAsset.url]);
  if (!earth || !clouds) return null;
  earth.colorSpace = SRGBColorSpace;
  return <group>
    <mesh><sphereGeometry args={[2, 96, 64]} /><meshStandardMaterial map={earth} roughness={0.85} metalness={0.05} /></mesh>
    <mesh><sphereGeometry args={[2.012, 64, 48]} /><meshStandardMaterial map={clouds} transparent opacity={0.2} depthWrite={false} /></mesh>
  </group>;
}
