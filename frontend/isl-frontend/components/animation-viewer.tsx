
"use client"

import { useEffect, useRef, useState } from "react"
import { Canvas, useLoader } from "@react-three/fiber"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { OrbitControls, useAnimations } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { Play, Pause, RotateCcw } from "lucide-react"
import * as THREE from "three"

interface AnimationViewerProps {
  animationData: {
    text: string
    animations: Array<{
      character: string
      modelUrl: string
      duration: number
    }>
  } | null
}

function AnimatedModel({
  modelUrl,
  isPlaying,
  onComplete,
}: {
  modelUrl: string
  isPlaying: boolean
  onComplete: () => void
}) {
  const meshRef = useRef<THREE.Group>(null)
  const gltf = useLoader(GLTFLoader, modelUrl)
  const { actions, mixer } = useAnimations(gltf.animations, meshRef)

  // useEffect(() => {
  //   const action = actions && Object.values(actions)[0]

  //   if (isPlaying && action) {
  //     action.reset().play().setLoop(THREE.LoopOnce, 1)
  //     action.timeScale = 2.0
  //     mixer.addEventListener("finished", onComplete)
  //   }

  //   return () => {
  //     mixer.stopAllAction()
  //     mixer.removeEventListener("finished", onComplete)
  //   }
  // }, [isPlaying, actions, mixer, onComplete])

  useEffect(() => {
  if (!actions || !gltf.animations?.length) return

  // Find the first animation with non-zero duration (some .glb files have empty animations at index 0)
  const validAnim = gltf.animations.find((anim: THREE.AnimationClip) => anim.duration > 0) || gltf.animations[1];

  const action = actions[validAnim.name]

  if (isPlaying && action) {
    action.reset().fadeIn(0.3).play().setLoop(THREE.LoopOnce, 1)
    action.timeScale = 2.0
    mixer.addEventListener("finished", onComplete)
  }

  return () => {
    mixer.stopAllAction()
    mixer.removeEventListener("finished", onComplete)
  }
}, [isPlaying, actions, mixer, onComplete, gltf.animations])


  return (
  <primitive
    ref={meshRef}
    object={gltf.scene}
    scale={[2, 2, 2]}          // Adjust to your avatar’s proportions
    position={[0, -7.0, 0]}    // Move model down so camera sees from chest up
  />
)
}

export default function AnimationViewer({ animationData }: AnimationViewerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [key, setKey] = useState(0)

  const handlePlay = () => {
    setIsPlaying(true)
  }

  const handlePause = () => {
    setIsPlaying(false)
  }

  const handleReset = () => {
    setIsPlaying(false)
    setCurrentIndex(0)
    setKey((prev) => prev + 1)
  }

  const handleAnimationComplete = () => {
    if (animationData && currentIndex < animationData.animations.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      setIsPlaying(false)
    }
  }

  if (!animationData) {
    return (
      <div className="h-96 flex items-center justify-center bg-gray-100 rounded-lg">
        <p className="text-gray-500">No animation data available</p>
      </div>
    )
  }

  const currentAnimation = animationData.animations[currentIndex]

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">Transcribed Text:</h3>
        <p className="text-blue-800">{animationData.text}</p>
      </div>

      <div className="h-[700px] bg-gray-100 rounded-lg relative">
        <Canvas key={key}  camera={{ position: [0, 0, 5.0], fov: 40 }}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[2, 5, 3]} intensity={1.8} castShadow />
            <directionalLight position={[-3, 2, 1]} intensity={1.0} />
            <directionalLight position={[0, 5, -3]} intensity={1.2} color={"#ffffff"} />
          {/* <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <pointLight position={[10, 10, 10]} /> */}
          {/* <OrbitControls enableRotate={false} enablePan={false} /> */}
          <OrbitControls enableZoom={true} enableRotate={false} enablePan={false} />
          {currentAnimation && (
            <AnimatedModel
              modelUrl={currentAnimation.modelUrl}
              isPlaying={isPlaying}
              onComplete={handleAnimationComplete}
            />
          )}
        </Canvas>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Button onClick={handlePlay} disabled={isPlaying}>
            <Play className="w-4 h-4 mr-2" />
            Play
          </Button>
          <Button onClick={handlePause} disabled={!isPlaying}>
            <Pause className="w-4 h-4 mr-2" />
            Pause
          </Button>
          <Button onClick={handleReset} variant="outline">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>

        <div className="text-sm text-gray-600">
          Animation {currentIndex + 1} of {animationData.animations.length}
          {currentAnimation && <span className="ml-2">(Character: "{currentAnimation.character}")</span>}
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold">Animation Sequence:</h4>
        <div className="flex flex-wrap gap-2">
          {animationData.animations.map((anim, index) => (
            <span
              key={index}
              className={`px-2 py-1 rounded text-sm ${
                index === currentIndex
                  ? "bg-blue-500 text-white"
                  : index < currentIndex
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-600"
              }`}
            >
              {anim.character}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
