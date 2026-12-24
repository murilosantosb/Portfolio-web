import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Group, MathUtils, Mesh, Vector3 } from 'three'

type Vec = [number, number, number]
const silver = '#a9a3ad'

function FitCamera({
  selected,
  chapter,
  reduced,
}: {
  selected: number | null
  chapter: number
  reduced: boolean
}) {
  const { camera, size } = useThree()
  const target = useMemo(() => new Vector3(), [])
  useFrame((_, delta) => {
    const positions = [
      [-1.15, -0.48, 0],
      [1.15, -0.48, 0],
      [1.15, 1.53, 0],
      [-1.15, 1.53, 0],
      [0, -1.48, 0],
      [0, -2.45, 0],
    ]
    const next = selected === null ? [0, 0, 0] : positions[selected]
    const speed = reduced ? 100 : 2.4
    target.x = MathUtils.damp(target.x, next[0] * 0.38, speed, delta)
    target.y = MathUtils.damp(target.y, next[1] * 0.38, speed, delta)
    camera.lookAt(target)
    const zoom =
      Math.min(size.width / 8.7, size.height / 8.5) *
      (selected === null
        ? 1
        : chapter === 0
          ? 1.14
          : chapter === 1
            ? 1.1
            : 1.06)
    camera.zoom = MathUtils.damp(camera.zoom, zoom, speed, delta)
    camera.updateProjectionMatrix()
  })
  return null
}

function Plate({
  width = 5.15,
  depth = 3.05,
}: {
  width?: number
  depth?: number
}) {
  return (
    <group>
      <RoundedBox args={[width, 0.11, depth]} radius={0.045} smoothness={2}>
        <meshStandardMaterial
          color="#4b4853"
          metalness={0.75}
          roughness={0.35}
        />
      </RoundedBox>
      <RoundedBox
        args={[width - 0.09, 0.018, depth - 0.09]}
        radius={0.025}
        position={[0, 0.067, 0]}
      >
        <meshStandardMaterial
          color="#24242c"
          metalness={0.65}
          roughness={0.48}
        />
      </RoundedBox>
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <mesh
            key={`${x}-${z}`}
            position={[x * (width / 2 - 0.17), 0.085, z * (depth / 2 - 0.17)]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[0.035, 0.055, 12]} />
            <meshStandardMaterial
              color="#aaa4af"
              metalness={0.9}
              roughness={0.3}
            />
          </mesh>
        )),
      )}
    </group>
  )
}

function Wire({ points, bright = false }: { points: Vec[]; bright?: boolean }) {
  const geometry = useMemo(() => {
    const curve = points.map((p) => new Vector3(...p))
    return curve
  }, [points])
  return (
    <group>
      {geometry.slice(1).map((end, i) => {
        const start = geometry[i],
          mid = start.clone().add(end).multiplyScalar(0.5),
          delta = end.clone().sub(start)
        return (
          <mesh
            key={i}
            position={mid}
            quaternion={new Mesh().quaternion.setFromUnitVectors(
              new Vector3(0, 1, 0),
              delta.clone().normalize(),
            )}
          >
            <cylinderGeometry
              args={[
                bright ? 0.013 : 0.008,
                bright ? 0.013 : 0.008,
                delta.length(),
                5,
              ]}
            />
            <meshBasicMaterial color={bright ? '#d7bcff' : '#81728e'} />
          </mesh>
        )
      })}
    </group>
  )
}

function Chip({
  position,
  size = [0.55, 0.22, 0.55],
  light = false,
}: {
  position: Vec
  size?: Vec
  light?: boolean
}) {
  return (
    <group position={position}>
      <RoundedBox args={size} radius={0.035} smoothness={2}>
        <meshStandardMaterial
          color={light ? '#8b7e94' : '#393841'}
          metalness={0.76}
          roughness={0.3}
          emissive={light ? '#483357' : '#000000'}
          emissiveIntensity={0.4}
        />
      </RoundedBox>
      <mesh position={[0, size[1] / 2 + 0.009, 0]}>
        <boxGeometry args={[size[0] * 0.77, 0.012, size[2] * 0.77]} />
        <meshStandardMaterial
          color="#88818e"
          metalness={0.9}
          roughness={0.28}
        />
      </mesh>
      {[-0.32, 0, 0.32].map((x) => (
        <mesh key={x} position={[x * size[0], size[1] / 2 + 0.017, 0]}>
          <boxGeometry args={[0.012, 0.01, size[2] * 0.6]} />
          <meshBasicMaterial color="#b2a3c0" />
        </mesh>
      ))}
    </group>
  )
}

function Layer({
  index,
  active,
  y,
  children,
  reduced,
}: {
  index: number
  active: number | null
  y: number
  children: React.ReactNode
  reduced: boolean
}) {
  const ref = useRef<Group>(null)
  const point = useMemo(() => new Vector3(), [])
  useFrame(({ camera, clock }, delta) => {
    if (ref.current) {
      const baseScale =
        index === 0 || index === 1 || index === 2 || index === 3 ? 0.55 : 1
      const emphasis = active === null ? 1 : active === index ? 1.04 : 0.96
      ref.current.scale.x = MathUtils.damp(
        ref.current.scale.x,
        baseScale * emphasis,
        reduced ? 100 : 4,
        delta,
      )
      ref.current.scale.z = MathUtils.damp(
        ref.current.scale.z,
        emphasis,
        reduced ? 100 : 4,
        delta,
      )
      ref.current.position.y = MathUtils.damp(
        ref.current.position.y,
        y +
          (active === index ? 0.13 : 0) +
          (reduced ? 0 : Math.sin(clock.elapsedTime * 0.65 + index) * 0.018),
        reduced ? 100 : 4,
        delta,
      )
      const visual = document.querySelector<HTMLElement>('.hero-visual')
      const button = visual?.querySelector<HTMLElement>(
        `[data-layer="${index}"]`,
      )
      const line = visual?.querySelector<SVGLineElement>(
        `[data-line="${index}"]`,
      )
      const dot = visual?.querySelector<SVGCircleElement>(
        `[data-dot="${index}"]`,
      )
      if (visual && button && line && dot) {
        ref.current.getWorldPosition(point)
        point.project(camera)
        const rect = visual.getBoundingClientRect(),
          b = button.getBoundingClientRect()
        const x = ((point.x + 1) * rect.width) / 2,
          py = ((1 - point.y) * rect.height) / 2
        const bx = b.left - rect.left + b.width / 2,
          by = b.top - rect.top + b.height / 2
        line.setAttribute('x1', String(bx))
        line.setAttribute('y1', String(by))
        line.setAttribute('x2', String(x))
        line.setAttribute('y2', String(py))
        dot.setAttribute('cx', String(x))
        dot.setAttribute('cy', String(py))
      }
    }
  })
  return (
    <group
      ref={ref}
      position={[
        index === 0 || index === 3
          ? -1.15
          : index === 1 || index === 2
            ? 1.15
            : 0,
        y,
        0,
      ]}
      scale={[
        index === 0 || index === 1 || index === 2 || index === 3 ? 0.55 : 1,
        1,
        1,
      ]}
    >
      <group>{children}</group>
      {active === index && (
        <pointLight
          position={[0, 1, 0]}
          color="#d6baff"
          intensity={4}
          distance={5}
        />
      )}
    </group>
  )
}

function Flow({
  index,
  active,
  reduced,
}: {
  index: number
  active: number | null
  reduced: boolean
}) {
  const ref = useRef<Mesh>(null)
  useFrame(({ clock }) => {
    if (ref.current && !reduced)
      ref.current.position.x =
        -1.7 +
        ((clock.elapsedTime * (active === index ? 0.8 : 0.22) + index) % 3.4)
  })
  return (
    <mesh ref={ref} position={[-1.7, 0.12, 0]}>
      <sphereGeometry args={[0.035, 8, 8]} />
      <meshBasicMaterial color={active === index ? '#fff4ff' : '#bda5dc'} />
    </mesh>
  )
}

function Rack({ position }: { position: Vec }) {
  return (
    <group position={position}>
      <RoundedBox args={[0.83, 0.65, 0.67]} radius={0.035} smoothness={2}>
        <meshStandardMaterial
          color="#292a31"
          metalness={0.82}
          roughness={0.36}
        />
      </RoundedBox>
      {[-0.21, 0, 0.21].map((y) => (
        <group key={y} position={[0, y, 0.342]}>
          <RoundedBox args={[0.73, 0.17, 0.025]} radius={0.012} smoothness={2}>
            <meshStandardMaterial
              color="#101116"
              metalness={0.7}
              roughness={0.48}
            />
          </RoundedBox>
          {Array.from({ length: 7 }, (_, i) => (
            <mesh key={i} position={[-0.25 + i * 0.055, 0, 0.017]}>
              <boxGeometry args={[0.032, 0.065, 0.008]} />
              <meshStandardMaterial
                color="#62616b"
                metalness={0.8}
                roughness={0.4}
              />
            </mesh>
          ))}
          {[0, 1].map((i) => (
            <mesh key={i} position={[0.23 + i * 0.055, 0, 0.019]}>
              <sphereGeometry args={[0.013, 6, 6]} />
              <meshBasicMaterial color="#d9c5f6" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}
function HeatSink({ position }: { position: Vec }) {
  return (
    <group position={position}>
      <RoundedBox args={[0.72, 0.13, 0.6]} radius={0.025}>
        <meshStandardMaterial color="#373943" metalness={0.9} roughness={0.3} />
      </RoundedBox>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[-0.3 + i * 0.075, 0.17, 0]}>
          <boxGeometry args={[0.026, 0.25, 0.55]} />
          <meshStandardMaterial
            color="#898791"
            metalness={0.85}
            roughness={0.32}
          />
        </mesh>
      ))}
    </group>
  )
}
function Frame({ width, depth }: { width: number; depth: number }) {
  return (
    <group>
      {[-1, 1].map((z) => (
        <mesh key={z} position={[0, 0.15, (z * depth) / 2]}>
          <boxGeometry args={[width, 0.13, 0.06]} />
          <meshStandardMaterial
            color="#8c8992"
            metalness={0.9}
            roughness={0.28}
          />
        </mesh>
      ))}
      {[-1, 1].map((x) => (
        <mesh key={x} position={[(x * width) / 2, 0.15, 0]}>
          <boxGeometry args={[0.06, 0.13, depth]} />
          <meshStandardMaterial
            color="#8c8992"
            metalness={0.9}
            roughness={0.28}
          />
        </mesh>
      ))}
    </group>
  )
}

function Architecture({
  active,
  reduced,
}: {
  active: number | null
  reduced: boolean
}) {
  const root = useRef<Group>(null)
  useFrame(({ pointer }, delta) => {
    if (root.current && !reduced) {
      root.current.rotation.y = MathUtils.damp(
        root.current.rotation.y,
        pointer.x * 0.045,
        2,
        delta,
      )
      root.current.rotation.x = MathUtils.damp(
        root.current.rotation.x,
        -pointer.y * 0.025,
        2,
        delta,
      )
    }
  })
  return (
    <group ref={root}>
      <Layer index={5} active={active} y={-2.45} reduced={reduced}>
        <Plate />
        <Frame width={5.05} depth={2.95} />
        {[-1.65, -0.55, 0.55, 1.65].map((x) => (
          <Rack key={x} position={[x, 0.43, 0.66]} />
        ))}
        {[-1.65, -0.55, 0.55, 1.65].map((x) =>
          [-0.7].map((z) => (
            <group key={`${x}-${z}`}>
              <Chip position={[x, 0.25, z]} size={[0.65, 0.32, 0.5]} />
              <Chip position={[x, 0.58, z]} size={[0.65, 0.3, 0.5]} />
              {[-0.17, 0, 0.17].map((dx) => (
                <mesh key={dx} position={[x + dx, 0.58, z + 0.258]}>
                  <sphereGeometry args={[0.018, 6, 6]} />
                  <meshBasicMaterial color="#cab4df" />
                </mesh>
              ))}
            </group>
          )),
        )}
        <Wire
          points={[
            [-2, 0.1, 0],
            [2, 0.1, 0],
          ]}
          bright
        />
        <Flow index={5} active={active} reduced={reduced} />
      </Layer>
      <Layer index={4} active={active} y={-1.48} reduced={reduced}>
        <Plate width={4.8} depth={2.8} />
        <Frame width={4.7} depth={2.7} />
        <Rack position={[-1.1, 0.38, 0.75]} />
        <Rack position={[1.1, 0.38, 0.75]} />
        {[-1.65, -0.55, 0.55, 1.65].map((x, i) => (
          <group key={x}>
            <Chip position={[x, 0.3, 0]} size={[0.75, 0.4, 0.8]} />
            {Array.from({ length: 8 }, (_, n) => (
              <mesh key={n} position={[x - 0.32 + n * 0.09, 0.51, 0]}>
                <boxGeometry args={[0.025, 0.018, 0.68]} />
                <meshStandardMaterial
                  color="#a09aa7"
                  metalness={0.8}
                  roughness={0.35}
                />
              </mesh>
            ))}
            <Wire
              points={[
                [x, 0.12, 0.65],
                [x, 0.12, 1],
                [i < 2 ? -0.3 : 0.3, 0.12, 1],
              ]}
            />
          </group>
        ))}
        <Flow index={4} active={active} reduced={reduced} />
      </Layer>
      <Layer index={0} active={active} y={-0.48} reduced={reduced}>
        <Plate />
        <Frame width={5.05} depth={2.95} />
        <HeatSink position={[-1.2, 0.18, 0.4]} />
        <HeatSink position={[1.2, 0.18, -0.4]} />
        {Array.from({ length: 7 }, (_, i) => (
          <Wire
            key={i}
            points={[
              [-2.2, 0.09, -0.95 + i * 0.3],
              [-1.2 + i * 0.18, 0.09, -0.95 + i * 0.3],
              [-0.8 + i * 0.18, 0.09, -0.5 + i * 0.25],
              [1.9, 0.09, -0.5 + i * 0.25],
            ]}
            bright={i === 3}
          />
        ))}
        {[
          [-1.55, -0.55],
          [-0.55, 0.55],
          [0.55, -0.45],
          [1.5, 0.5],
        ].map(([x, z], i) => (
          <Chip key={i} position={[x, 0.2, z]} size={[0.48, 0.2, 0.4]} />
        ))}
        <Flow index={0} active={active} reduced={reduced} />
      </Layer>
      <Layer index={1} active={active} y={-0.48} reduced={reduced}>
        <Plate width={4.65} depth={2.7} />
        <Frame width={4.55} depth={2.6} />
        <Rack position={[1, 0.46, 0.55]} />
        <HeatSink position={[-1, 0.18, -0.5]} />
        {[-1.5, -0.5, 0.5, 1.5].map((x, i) => (
          <group key={x}>
            <Chip
              position={[x, 0.27, i % 2 ? 0.45 : -0.4]}
              size={[0.48, 0.38, 0.48]}
              light
            />
            <Wire
              points={[
                [x, 0.1, i % 2 ? 0.45 : -0.4],
                [x, 0.1, 0],
                [x + 0.8, 0.1, 0],
              ]}
              bright
            />
          </group>
        ))}
        <Flow index={1} active={active} reduced={reduced} />
      </Layer>
      <Layer index={3} active={active} y={1.53} reduced={reduced}>
        <Plate width={3.7} depth={2.35} />
        {[-1.2, -0.4, 0.4, 1.2].map((x, i) =>
          [-0.65, 0, 0.65].map((z, j) => (
            <group key={`${x}-${z}`}>
              <mesh position={[x, 0.23 + (i % 2) * 0.2, z]}>
                <sphereGeometry args={[0.07, 10, 10]} />
                <meshStandardMaterial
                  color="#e3ccec"
                  emissive="#a27acb"
                  emissiveIntensity={0.7}
                />
              </mesh>
              {i < 3 && (
                <Wire
                  points={[
                    [x, 0.23 + (i % 2) * 0.2, z],
                    [
                      x + 0.8,
                      0.23 + ((i + 1) % 2) * 0.2,
                      j === 2 ? 0 : z + 0.65,
                    ],
                  ]}
                />
              )}
            </group>
          )),
        )}
      </Layer>
      <Layer index={2} active={active} y={1.53} reduced={reduced}>
        <Plate width={2.8} depth={1.9} />
        <Chip position={[0, 0.55, 0]} size={[1.05, 0.9, 1.05]} light />
        <Frame width={2.6} depth={1.75} />
        {[-0.64, 0.64].map((x) => (
          <group key={x}>
            <mesh position={[x, 0.62, 0.57]}>
              <boxGeometry args={[0.09, 1.05, 0.09]} />
              <meshStandardMaterial
                color="#aaa5ae"
                metalness={0.9}
                roughness={0.28}
              />
            </mesh>
            <mesh position={[x, 0.62, -0.57]}>
              <boxGeometry args={[0.09, 1.05, 0.09]} />
              <meshStandardMaterial
                color="#77737f"
                metalness={0.9}
                roughness={0.3}
              />
            </mesh>
          </group>
        ))}
        <Wire
          points={[
            [-0.55, 0.22, 0.56],
            [0.55, 0.22, 0.56],
          ]}
          bright
        />
        {[1.35, 1.7].map((s) => (
          <mesh key={s} position={[0, 0.56, 0]}>
            <boxGeometry args={[s, 1.1, s]} />
            <meshPhysicalMaterial
              color="#c5b2dc"
              transparent
              opacity={0.09}
              metalness={0.2}
              roughness={0.15}
              clearcoat={1}
              depthWrite={false}
            />
          </mesh>
        ))}
        {[-0.9, 0.9].map((x) => (
          <Wire
            key={x}
            points={[
              [x, 0.1, -0.7],
              [x, 0.9, -0.7],
              [x, 0.9, 0.7],
            ]}
            bright
          />
        ))}
      </Layer>
      {[-1.5, 1.5].map((x) => (
        <Wire
          key={x}
          points={[
            [x, -2.35, 0.95],
            [x, -1.38, 0.95],
            [x, -0.38, 0.95],
            [x * 0.8, 0.65, 0.95],
          ]}
        />
      ))}
    </group>
  )
}

function Visibility({ onChange }: { onChange: (visible: boolean) => void }) {
  const { gl } = useThree()
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      onChange(entry.isIntersecting),
    )
    observer.observe(gl.domElement)
    return () => observer.disconnect()
  }, [gl, onChange])
  return null
}

export default function Sculpture({
  active,
  selected,
  chapter,
}: {
  active: number | null
  selected: number | null
  chapter: number
}) {
  const [reduced, setReduced] = useState(true)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return (
    <Canvas
      orthographic
      camera={{ position: [8, 7, 9], zoom: 70, near: 0.1, far: 100 }}
      dpr={[1, 1.4]}
      frameloop={visible ? 'always' : 'never'}
      gl={{ antialias: true, powerPreference: 'low-power' }}
      fallback={
        <div className="webgl-fallback">
          Arquitetura computacional em camadas
        </div>
      }
    >
      <FitCamera selected={selected} chapter={chapter} reduced={reduced} />
      <Visibility onChange={setVisible} />
      <ambientLight intensity={1.05} />
      <hemisphereLight args={['#eee7f1', '#292630', 1.1]} />
      <directionalLight position={[3, 8, 6]} intensity={3} color="#fff5f4" />
      <directionalLight position={[-5, 3, -4]} intensity={2} color={silver} />
      <pointLight position={[1, 3, 2]} intensity={12} color="#aa86d1" />
      <Architecture active={active} reduced={reduced} />
    </Canvas>
  )
}
