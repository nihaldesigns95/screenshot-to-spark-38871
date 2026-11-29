import { BackSide, Color, AdditiveBlending } from 'three';
import { useMemo } from 'react';
export function Atmosphere({ color }: { color: string }) {
  const uniforms = useMemo(() => ({ glowColor: { value: new Color(color) } }), [color]);
  return <mesh><sphereGeometry args={[2.085, 64, 48]} /><shaderMaterial transparent depthWrite={false} side={BackSide} blending={AdditiveBlending} uniforms={uniforms}
    vertexShader={'varying vec3 vNormal; varying vec3 vPosition; void main(){vNormal=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.0);vPosition=p.xyz;gl_Position=projectionMatrix*p;}'}
    fragmentShader={'uniform vec3 glowColor; varying vec3 vNormal; varying vec3 vPosition; void main(){float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(-vPosition))),3.0);gl_FragColor=vec4(glowColor,rim*0.38);}'} />
  </mesh>;
}
