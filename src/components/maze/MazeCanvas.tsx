import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Box, Sphere, Cylinder } from "@react-three/drei";
import * as THREE from "three";

interface Gate {
  id: string;
  type: "ai" | "human";
  content: string;
  position: { x: number; z: number };
}

interface MazeCanvasProps {
  playerPosition: { x: number; z: number };
  opponentPosition: { x: number; z: number } | null;
  gates: Gate[];
  onPlayerMove: (position: { x: number; z: number }) => void;
  isFrozen: boolean;
  speedBoost: boolean;
  showCompass: boolean;
}

function Player({ position, isFrozen }: { position: { x: number; z: number }; isFrozen: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current && !isFrozen) {
      meshRef.current.rotation.y += 0.02;
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.5, 32, 32]} position={[position.x, 0.5, position.z]}>
      <meshStandardMaterial 
        color={isFrozen ? "#60a5fa" : "#a855f7"} 
        emissive={isFrozen ? "#3b82f6" : "#9333ea"}
        emissiveIntensity={0.5}
      />
    </Sphere>
  );
}

function Opponent({ position }: { position: { x: number; z: number } }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y -= 0.02;
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.5, 32, 32]} position={[position.x, 0.5, position.z]}>
      <meshStandardMaterial 
        color="#fb923c" 
        emissive="#f97316"
        emissiveIntensity={0.5}
      />
    </Sphere>
  );
}

function GateMarker({ gate }: { gate: Gate }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <Cylinder 
      ref={meshRef}
      args={[0.3, 0.3, 2, 32]} 
      position={[gate.position.x, 1, gate.position.z]}
    >
      <meshStandardMaterial 
        color={gate.type === "ai" ? "#ef4444" : "#22c55e"}
        emissive={gate.type === "ai" ? "#dc2626" : "#16a34a"}
        emissiveIntensity={0.6}
        transparent
        opacity={0.8}
      />
    </Cylinder>
  );
}

function MazeWalls() {
  return (
    <group>
      {/* Outer walls */}
      <Box args={[20, 3, 0.5]} position={[0, 1.5, -10]}>
        <meshStandardMaterial color="#8b5cf6" />
      </Box>
      <Box args={[20, 3, 0.5]} position={[0, 1.5, 10]}>
        <meshStandardMaterial color="#8b5cf6" />
      </Box>
      <Box args={[0.5, 3, 20]} position={[-10, 1.5, 0]}>
        <meshStandardMaterial color="#8b5cf6" />
      </Box>
      <Box args={[0.5, 3, 20]} position={[10, 1.5, 0]}>
        <meshStandardMaterial color="#8b5cf6" />
      </Box>

      {/* Inner maze walls */}
      <Box args={[8, 3, 0.5]} position={[-2, 1.5, -5]}>
        <meshStandardMaterial color="#a78bfa" />
      </Box>
      <Box args={[8, 3, 0.5]} position={[2, 1.5, 5]}>
        <meshStandardMaterial color="#a78bfa" />
      </Box>
      <Box args={[0.5, 3, 8]} position={[-5, 1.5, 2]}>
        <meshStandardMaterial color="#a78bfa" />
      </Box>
      <Box args={[0.5, 3, 8]} position={[5, 1.5, -2]}>
        <meshStandardMaterial color="#a78bfa" />
      </Box>
    </group>
  );
}

function CompassArrow({ show }: { show: boolean }) {
  if (!show) return null;

  return (
    <mesh position={[0, 3, 0]} rotation={[0, 0, Math.PI / 4]}>
      <coneGeometry args={[0.5, 1.5, 3]} />
      <meshStandardMaterial color="#14b8a6" emissive="#0d9488" emissiveIntensity={0.8} />
    </mesh>
  );
}

const MazeCanvas = ({ 
  playerPosition, 
  opponentPosition, 
  gates, 
  onPlayerMove, 
  isFrozen,
  speedBoost,
  showCompass 
}: MazeCanvasProps) => {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isFrozen) return;

      const speed = speedBoost ? 0.3 : 0.15;
      let newX = playerPosition.x;
      let newZ = playerPosition.z;

      switch(e.key) {
        case "ArrowUp":
        case "w":
          newZ -= speed;
          break;
        case "ArrowDown":
        case "s":
          newZ += speed;
          break;
        case "ArrowLeft":
        case "a":
          newX -= speed;
          break;
        case "ArrowRight":
        case "d":
          newX += speed;
          break;
      }

      // Boundary checking
      newX = Math.max(-9.5, Math.min(9.5, newX));
      newZ = Math.max(-9.5, Math.min(9.5, newZ));

      onPlayerMove({ x: newX, z: newZ });
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [playerPosition, isFrozen, speedBoost, onPlayerMove]);

  return (
    <div className="w-full h-full">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 15, 15]} />
        <OrbitControls 
          enablePan={false}
          minDistance={10}
          maxDistance={30}
          maxPolarAngle={Math.PI / 2.5}
        />

        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <pointLight position={[0, 5, 0]} intensity={0.5} color="#a855f7" />

        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#f3e8ff" />
        </mesh>

        {/* Maze elements */}
        <MazeWalls />
        <Player position={playerPosition} isFrozen={isFrozen} />
        {opponentPosition && <Opponent position={opponentPosition} />}
        {gates.map(gate => <GateMarker key={gate.id} gate={gate} />)}
        <CompassArrow show={showCompass} />

        {/* Goal marker */}
        <Sphere args={[0.8, 32, 32]} position={[0, 0.8, 0]}>
          <meshStandardMaterial 
            color="#fbbf24" 
            emissive="#f59e0b"
            emissiveIntensity={0.8}
          />
        </Sphere>
      </Canvas>
    </div>
  );
};

export default MazeCanvas;
