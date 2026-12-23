import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Group, MathUtils, Mesh, Vector3 } from 'three'

type Vec = [number, number, number]
const silver = '#a9a3ad'

function FitCamera() {
  const { camera, size } = useThree()
  useEffect(() => { camera.zoom = Math.min(size.width / 8.7, size.height / 8.5); camera.updateProjectionMatrix() }, [camera, size])
  return null
}

function Plate({ width = 5.15, depth = 3.05 }: { width?: number, depth?: number }) {
  return <group>
    <RoundedBox args={[width, .11, depth]} radius={.045} smoothness={2}><meshStandardMaterial color="#4b4853" metalness={.75} roughness={.35} /></RoundedBox>
    <RoundedBox args={[width - .09, .018, depth - .09]} radius={.025} position={[0, .067, 0]}><meshStandardMaterial color="#24242c" metalness={.65} roughness={.48} /></RoundedBox>
    {[-1, 1].flatMap(x => [-1, 1].map(z => <mesh key={`${x}-${z}`} position={[x * (width / 2 - .17), .085, z * (depth / 2 - .17)]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[.035, .055, 12]} /><meshStandardMaterial color="#aaa4af" metalness={.9} roughness={.3} /></mesh>))}
  </group>
}

function Wire({ points, bright = false }: { points: Vec[], bright?: boolean }) {
  const geometry = useMemo(() => {
    const curve = points.map(p => new Vector3(...p))
    return curve
  }, [points])
  return <group>{geometry.slice(1).map((end, i) => {
    const start = geometry[i], mid = start.clone().add(end).multiplyScalar(.5), delta = end.clone().sub(start)
    return <mesh key={i} position={mid} quaternion={new Mesh().quaternion.setFromUnitVectors(new Vector3(0, 1, 0), delta.clone().normalize())}><cylinderGeometry args={[bright ? .013 : .008, bright ? .013 : .008, delta.length(), 5]} /><meshBasicMaterial color={bright ? '#d7bcff' : '#81728e'} /></mesh>
  })}</group>
}

function Chip({ position, size = [.55, .22, .55], light = false }: { position: Vec, size?: Vec, light?: boolean }) {
  return <group position={position}><RoundedBox args={size} radius={.035} smoothness={2}><meshStandardMaterial color={light ? '#8b7e94' : '#393841'} metalness={.76} roughness={.3} emissive={light ? '#483357' : '#000000'} emissiveIntensity={.4} /></RoundedBox>
    <mesh position={[0, size[1] / 2 + .009, 0]}><boxGeometry args={[size[0] * .77, .012, size[2] * .77]} /><meshStandardMaterial color="#88818e" metalness={.9} roughness={.28} /></mesh>
    {[-.32, 0, .32].map(x => <mesh key={x} position={[x * size[0], size[1] / 2 + .017, 0]}><boxGeometry args={[.012, .01, size[2] * .6]} /><meshBasicMaterial color="#b2a3c0" /></mesh>)}
  </group>
}

function Layer({ index, active, y, children, reduced }: { index: number, active: number | null, y: number, children: React.ReactNode, reduced: boolean }) {
  const ref = useRef<Group>(null)
  const point = useMemo(() => new Vector3(), [])
  useFrame(({ camera, clock }, delta) => { if (ref.current) {
    ref.current.position.y = MathUtils.damp(ref.current.position.y, y + (active === index ? .13 : 0) + (reduced ? 0 : Math.sin(clock.elapsedTime * .65 + index) * .018), reduced ? 100 : 4, delta)
    const visual = document.querySelector<HTMLElement>('.hero-visual')
    const button = visual?.querySelector<HTMLElement>(`[data-layer="${index}"]`)
    const line = visual?.querySelector<SVGLineElement>(`[data-line="${index}"]`)
    const dot = visual?.querySelector<SVGCircleElement>(`[data-dot="${index}"]`)
    if (visual && button && line && dot) {
      ref.current.getWorldPosition(point); point.project(camera)
      const rect = visual.getBoundingClientRect(), b = button.getBoundingClientRect()
      const x = (point.x + 1) * rect.width / 2, py = (1 - point.y) * rect.height / 2
      const bx = b.left - rect.left + b.width / 2, by = b.top - rect.top + b.height / 2
      line.setAttribute('x1', String(bx)); line.setAttribute('y1', String(by)); line.setAttribute('x2', String(x)); line.setAttribute('y2', String(py))
      dot.setAttribute('cx', String(x)); dot.setAttribute('cy', String(py))
    }
  } })
  return <group ref={ref} position={[index === 0 || index === 3 ? -1.15 : index === 1 || index === 2 ? 1.15 : 0, y, 0]} scale={[index === 0 || index === 1 || index === 2 || index === 3 ? .55 : 1, 1, 1]}>
    <group>{children}</group>
    {active === index && <pointLight position={[0, 1, 0]} color="#d6baff" intensity={4} distance={5} />}
  </group>
}

function Flow({ index, active, reduced }: { index: number, active: number | null, reduced: boolean }) {
  const ref = useRef<Mesh>(null)
  useFrame(({ clock }) => { if (ref.current && !reduced) ref.current.position.x = -1.7 + ((clock.elapsedTime * (active === index ? .8 : .22) + index) % 3.4) })
  return <mesh ref={ref} position={[-1.7, .12, 0]}><sphereGeometry args={[.035, 8, 8]} /><meshBasicMaterial color={active === index ? '#fff4ff' : '#bda5dc'} /></mesh>
}


function Rack({ position }: { position: Vec }) {
  return <group position={position}>
    <RoundedBox args={[.83,.65,.67]} radius={.035} smoothness={2}><meshStandardMaterial color="#292a31" metalness={.82} roughness={.36}/></RoundedBox>
    {[-.21,0,.21].map(y => <group key={y} position={[0,y,.342]}>
      <RoundedBox args={[.73,.17,.025]} radius={.012} smoothness={2}><meshStandardMaterial color="#101116" metalness={.7} roughness={.48}/></RoundedBox>
      {Array.from({length: 7}, (_,i) => <mesh key={i} position={[-.25+i*.055,0,.017]}><boxGeometry args={[.032,.065,.008]}/><meshStandardMaterial color="#62616b" metalness={.8} roughness={.4}/></mesh>)}
      {[0,1].map(i => <mesh key={i} position={[.23+i*.055,0,.019]}><sphereGeometry args={[.013,6,6]}/><meshBasicMaterial color="#d9c5f6"/></mesh>)}
    </group>)}
  </group>
}
function HeatSink({ position }: { position: Vec }) {
 return <group position={position}><RoundedBox args={[.72,.13,.6]} radius={.025}><meshStandardMaterial color="#373943" metalness={.9} roughness={.3}/></RoundedBox>{Array.from({length:9},(_,i)=><mesh key={i} position={[-.3+i*.075,.17,0]}><boxGeometry args={[.026,.25,.55]}/><meshStandardMaterial color="#898791" metalness={.85} roughness={.32}/></mesh>)}</group>
}
function Frame({ width, depth }: { width:number, depth:number }) {
 return <group>{[-1,1].map(z=><mesh key={z} position={[0,.15,z*depth/2]}><boxGeometry args={[width,.13,.06]}/><meshStandardMaterial color="#8c8992" metalness={.9} roughness={.28}/></mesh>)}{[-1,1].map(x=><mesh key={x} position={[x*width/2,.15,0]}><boxGeometry args={[.06,.13,depth]}/><meshStandardMaterial color="#8c8992" metalness={.9} roughness={.28}/></mesh>)}</group>
}

function Architecture({ active, reduced }: { active: number | null, reduced: boolean }) {
  const root = useRef<Group>(null)
  useFrame(({ pointer }, delta) => { if (root.current && !reduced) { root.current.rotation.y = MathUtils.damp(root.current.rotation.y, pointer.x * .045, 2, delta); root.current.rotation.x = MathUtils.damp(root.current.rotation.x, -pointer.y * .025, 2, delta) } })
  return <group ref={root}>
    <Layer index={5} active={active} y={-2.45} reduced={reduced}><Plate /><Frame width={5.05} depth={2.95}/>{[-1.65,-.55,.55,1.65].map(x => <Rack key={x} position={[x,.43,.66]}/>)}
      {[-1.65, -.55, .55, 1.65].map(x => [-.7].map(z => <group key={`${x}-${z}`}><Chip position={[x, .25, z]} size={[.65, .32, .5]} /><Chip position={[x, .58, z]} size={[.65, .30, .5]} />{[-.17, 0, .17].map(dx => <mesh key={dx} position={[x + dx, .58, z + .258]}><sphereGeometry args={[.018, 6, 6]} /><meshBasicMaterial color="#cab4df" /></mesh>)}</group>))}
      <Wire points={[[-2, .1, 0], [2, .1, 0]]} bright /><Flow index={5} active={active} reduced={reduced} />
    </Layer>
    <Layer index={4} active={active} y={-1.48} reduced={reduced}><Plate width={4.8} depth={2.8} /><Frame width={4.7} depth={2.7}/><Rack position={[-1.1,.38,.75]}/><Rack position={[1.1,.38,.75]}/>
      {[-1.65, -.55, .55, 1.65].map((x, i) => <group key={x}><Chip position={[x, .3, 0]} size={[.75, .4, .8]} />{Array.from({ length: 8 }, (_, n) => <mesh key={n} position={[x - .32 + n * .09, .51, 0]}><boxGeometry args={[.025, .018, .68]} /><meshStandardMaterial color="#a09aa7" metalness={.8} roughness={.35} /></mesh>)}<Wire points={[[x, .12, .65], [x, .12, 1], [i < 2 ? -.3 : .3, .12, 1]]} /></group>)}<Flow index={4} active={active} reduced={reduced} />
    </Layer>
    <Layer index={0} active={active} y={-.48} reduced={reduced}><Plate /><Frame width={5.05} depth={2.95}/><HeatSink position={[-1.2,.18,.4]}/><HeatSink position={[1.2,.18,-.4]}/>
      {Array.from({ length: 7 }, (_, i) => <Wire key={i} points={[[-2.2, .09, -.95 + i * .3], [-1.2 + i * .18, .09, -.95 + i * .3], [-.8 + i * .18, .09, -.5 + i * .25], [1.9, .09, -.5 + i * .25]]} bright={i === 3} />)}
      {[[-1.55, -.55], [-.55, .55], [.55, -.45], [1.5, .5]].map(([x, z], i) => <Chip key={i} position={[x, .2, z]} size={[.48, .2, .4]} />)}<Flow index={0} active={active} reduced={reduced} />
    </Layer>
    <Layer index={1} active={active} y={-.48} reduced={reduced}><Plate width={4.65} depth={2.7} /><Frame width={4.55} depth={2.6}/><Rack position={[1,.46,.55]}/><HeatSink position={[-1,.18,-.5]}/>
      {[-1.5, -.5, .5, 1.5].map((x, i) => <group key={x}><Chip position={[x, .27, i % 2 ? .45 : -.4]} size={[.48, .38, .48]} light /><Wire points={[[x, .1, i % 2 ? .45 : -.4], [x, .1, 0], [x + .8, .1, 0]]} bright /></group>)}<Flow index={1} active={active} reduced={reduced} />
    </Layer>
    <Layer index={3} active={active} y={1.53} reduced={reduced}><Plate width={3.7} depth={2.35} />
      {[-1.2, -.4, .4, 1.2].map((x, i) => [-.65, 0, .65].map((z, j) => <group key={`${x}-${z}`}><mesh position={[x, .23 + (i % 2) * .2, z]}><sphereGeometry args={[.07, 10, 10]} /><meshStandardMaterial color="#e3ccec" emissive="#a27acb" emissiveIntensity={.7} /></mesh>{i < 3 && <Wire points={[[x, .23 + (i % 2) * .2, z], [x + .8, .23 + ((i + 1) % 2) * .2, j === 2 ? 0 : z + .65]]} />}</group>))}
    </Layer>
    <Layer index={2} active={active} y={1.53} reduced={reduced}><Plate width={2.8} depth={1.9} />
      <Chip position={[0, .55, 0]} size={[1.05, .9, 1.05]} light />
      <Frame width={2.6} depth={1.75}/>
      {[-.64,.64].map(x => <group key={x}><mesh position={[x,.62,.57]}><boxGeometry args={[.09,1.05,.09]}/><meshStandardMaterial color="#aaa5ae" metalness={.9} roughness={.28}/></mesh><mesh position={[x,.62,-.57]}><boxGeometry args={[.09,1.05,.09]}/><meshStandardMaterial color="#77737f" metalness={.9} roughness={.3}/></mesh></group>)}
      <Wire points={[[-.55,.22,.56],[.55,.22,.56]]} bright />
      {[1.35, 1.7].map(s => <mesh key={s} position={[0, .56, 0]}><boxGeometry args={[s, 1.1, s]} /><meshPhysicalMaterial color="#c5b2dc" transparent opacity={.09} metalness={.2} roughness={.15} clearcoat={1} depthWrite={false} /></mesh>)}
      {[-.9, .9].map(x => <Wire key={x} points={[[x, .1, -.7], [x, .9, -.7], [x, .9, .7]]} bright />)}
    </Layer>
    {[-1.5, 1.5].map(x => <Wire key={x} points={[[x, -2.35, .95], [x, -1.38, .95], [x, -.38, .95], [x * .8, .65, .95]]} />)}
  </group>
}

function Visibility({ onChange }: { onChange: (visible: boolean) => void }) {
  const { gl } = useThree()
  useEffect(() => { const observer = new IntersectionObserver(([entry]) => onChange(entry.isIntersecting)); observer.observe(gl.domElement); return () => observer.disconnect() }, [gl, onChange])
  return null
}

export default function Sculpture({ active }: { active: number | null }) {
  const [reduced, setReduced] = useState(true)
  const [visible, setVisible] = useState(true)
  useEffect(() => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); const update = () => setReduced(media.matches); update(); media.addEventListener('change', update); return () => media.removeEventListener('change', update) }, [])
  return <Canvas orthographic camera={{ position: [8, 7, 9], zoom: 70, near: .1, far: 100 }} dpr={[1, 1.4]} frameloop={visible ? 'always' : 'never'} gl={{ antialias: true, powerPreference: 'low-power' }} fallback={<div className="webgl-fallback">Arquitetura computacional em camadas</div>}>
    <FitCamera /><Visibility onChange={setVisible} /><ambientLight intensity={1.05} /><hemisphereLight args={["#eee7f1", "#292630", 1.1]} /><directionalLight position={[3, 8, 6]} intensity={3} color="#fff5f4" /><directionalLight position={[-5, 3, -4]} intensity={2} color={silver} /><pointLight position={[1, 3, 2]} intensity={12} color="#aa86d1" />
    <Architecture active={active} reduced={reduced} />
  </Canvas>
}

