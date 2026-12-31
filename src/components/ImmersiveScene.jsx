import { Float, Stars } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Component, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return <div className="scene-fallback" aria-hidden="true" />
    return this.props.children
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function Core({ reduceMotion }) {
  const group = useRef()
  const core = useRef()

  useFrame(({ pointer, clock }, delta) => {
    if (!group.current || !core.current) return

    if (reduceMotion) {
      group.current.rotation.set(0, 0, 0)
      core.current.rotation.z = 0
      return
    }

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.x * 0.42 + clock.elapsedTime * 0.08,
      3,
      delta,
    )
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      pointer.y * 0.22,
      3,
      delta,
    )
    core.current.rotation.z += delta * 0.12
  })

  return (
    <group ref={group}>
      <Float
        speed={reduceMotion ? 0 : 1.8}
        rotationIntensity={reduceMotion ? 0 : 0.35}
        floatIntensity={reduceMotion ? 0 : 0.55}
      >
        <mesh ref={core}>
          <torusKnotGeometry args={[1.25, 0.34, 220, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#8b5cf6"
            emissive="#43228f"
            emissiveIntensity={1.4}
            metalness={0.72}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.012, 12, 160]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.7} />
        </mesh>
        <mesh rotation={[0.35, Math.PI / 2, 0]}>
          <torusGeometry args={[2.42, 0.008, 12, 160]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.45} />
        </mesh>
      </Float>
      <pointLight position={[3, 4, 5]} color="#38bdf8" intensity={32} distance={12} />
      <pointLight position={[-4, -2, 3]} color="#8b5cf6" intensity={42} distance={12} />
    </group>
  )
}

function ParticleField({ reduceMotion }) {
  const points = useRef()
  const positions = useMemo(() => {
    const result = new Float32Array(180 * 3)
    for (let i = 0; i < 180; i += 1) {
      const radius = 3.2 + ((i * 37) % 83) / 83 * 3.8
      const angle = ((i * 47) % 360) / 360 * Math.PI * 2
      result[i * 3] = Math.cos(angle) * radius
      result[i * 3 + 1] = ((((i * 61) % 101) / 101) - 0.5) * 7
      result[i * 3 + 2] = Math.sin(angle) * radius
    }
    return result
  }, [])

  useFrame((_, delta) => {
    if (points.current && !reduceMotion) points.current.rotation.y += delta * 0.025
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#8b5cf6"
        size={0.026}
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  )
}

export default function ImmersiveScene({ reduceMotion = false }) {
  const containerRef = useRef(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const element = containerRef.current
    if (!element || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '120px', threshold: 0 },
    )
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  if (!supportsWebGL()) {
    return <div className="scene-wrap scene-fallback" aria-hidden="true" />
  }

  return (
    <div ref={containerRef} className="scene-wrap" aria-hidden="true">
      <SceneErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={visible && !reduceMotion ? 'always' : 'demand'}
          camera={{ position: [0, 0, 7.2], fov: 46 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.42} />
          <Stars radius={18} depth={12} count={650} factor={1.5} saturation={0} fade speed={reduceMotion ? 0 : 0.35} />
          <Core reduceMotion={reduceMotion} />
          <ParticleField reduceMotion={reduceMotion} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}
