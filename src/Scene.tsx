import * as THREE from 'three';
import {
  useRef,
  useReducer,
  useMemo,
  type ReactNode,
  Suspense,
  Component,
} from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  useGLTF,
  MeshTransmissionMaterial,
  Environment,
  Lightformer,
} from '@react-three/drei';
import {
  CuboidCollider,
  BallCollider,
  Physics,
  RigidBody,
  type RapierRigidBody,
} from '@react-three/rapier';
import { EffectComposer, N8AO } from '@react-three/postprocessing';
import { easing } from 'maath';

const accents = ['#4060ff', '#20ffa0', '#ff4060', '#ffcc00'] as const;

type ConnectorProps = {
  position?: [number, number, number];
  children?: ReactNode;
  vec?: THREE.Vector3;
  scale?: number | [number, number, number];
  r?: (range: number) => number;
  accent?: boolean;
  color?: string;
  roughness?: number;
  [key: string]: unknown;
};

type ShuffleItem = {
  color: string;
  roughness: number;
  accent?: boolean;
};

const shuffle = (accent = 0): ShuffleItem[] => [
  { color: '#444', roughness: 0.1 },
  { color: '#444', roughness: 0.75 },
  { color: '#444', roughness: 0.75 },
  { color: 'white', roughness: 0.1 },
  { color: 'white', roughness: 0.75 },
  { color: 'white', roughness: 0.1 },
  { color: accents[accent], roughness: 0.1, accent: true },
  { color: accents[accent], roughness: 0.75, accent: true },
  { color: accents[accent], roughness: 0.1, accent: true },
];

function Connector({
  position,
  children,
  vec = new THREE.Vector3(),
  r = THREE.MathUtils.randFloatSpread,
  accent,
  color,
  roughness,
  ...props
}: ConnectorProps) {
  const api = useRef<RapierRigidBody>(null);
  const pos = useMemo(
    () => position || ([r(10), r(10), r(10)] as [number, number, number]),
    [position, r]
  );
  useFrame((_state, delta) => {
    delta = Math.min(0.1, delta);
    if (api.current) {
      api.current.applyImpulse(
        vec.copy(api.current.translation()).negate().multiplyScalar(0.2),
        true
      );
    }
  });
  return (
    <RigidBody
      linearDamping={4}
      angularDamping={1}
      friction={0.1}
      position={pos}
      ref={api}
      colliders={false}
    >
      <CuboidCollider args={[0.38, 1.27, 0.38]} />
      <CuboidCollider args={[1.27, 0.38, 0.38]} />
      <CuboidCollider args={[0.38, 0.38, 1.27]} />
      {children ? (
        children
      ) : (
        <Model color={color} roughness={roughness} {...props} />
      )}
      {accent && color && (
        <pointLight intensity={4} distance={2.5} color={color} />
      )}
    </RigidBody>
  );
}

function Pointer({ vec = new THREE.Vector3() }: { vec?: THREE.Vector3 }) {
  const ref = useRef<RapierRigidBody>(null);
  useFrame(({ mouse, viewport }) => {
    if (ref.current) {
      ref.current.setNextKinematicTranslation(
        vec.set(
          (mouse.x * viewport.width) / 2,
          (mouse.y * viewport.height) / 2,
          0
        )
      );
    }
  });
  return (
    <RigidBody
      position={[0, 0, 0]}
      type='kinematicPosition'
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[1]} />
    </RigidBody>
  );
}

type ModelProps = {
  children?: ReactNode;
  color?: string;
  roughness?: number;
};

type GLTFResult = {
  nodes: {
    connector: THREE.Mesh;
  };
  materials: {
    base: THREE.MeshStandardMaterial;
  };
};

function ModelWithGLTF({
  children,
  color = 'white',
  roughness = 0,
  ...props
}: ModelProps) {
  const ref = useRef<THREE.Mesh>(null);
  const { nodes, materials } = useGLTF(
    '/c-transformed.glb'
  ) as unknown as GLTFResult;

  useFrame((_state, delta) => {
    if (ref.current?.material && 'color' in ref.current.material) {
      easing.dampC(
        (ref.current.material as THREE.MeshStandardMaterial).color,
        color,
        0.2,
        delta
      );
    }
  });

  return (
    <mesh
      ref={ref}
      castShadow
      receiveShadow
      scale={10}
      geometry={nodes.connector.geometry}
      {...props}
    >
      <meshStandardMaterial
        metalness={0.2}
        roughness={roughness}
        map={materials.base.map}
      />
      {children}
    </mesh>
  );
}

function ModelFallback({
  children,
  color = 'white',
  roughness = 0,
}: ModelProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.children.forEach((child) => {
        if (
          child instanceof THREE.Mesh &&
          child.material &&
          'color' in child.material
        ) {
          easing.dampC(
            (child.material as THREE.MeshStandardMaterial).color,
            color,
            0.2,
            delta
          );
        }
      });
    }
  });

  return (
    <group ref={ref} scale={10}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.38, 1.27, 0.38]} />
        <meshStandardMaterial
          metalness={0.2}
          roughness={roughness}
          color={color}
        />
      </mesh>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.27, 0.38, 0.38]} />
        <meshStandardMaterial
          metalness={0.2}
          roughness={roughness}
          color={color}
        />
      </mesh>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.38, 1.27]} />
        <meshStandardMaterial
          metalness={0.2}
          roughness={roughness}
          color={color}
        />
      </mesh>
      {children}
    </group>
  );
}

class ModelErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn('Failed to load GLB file, using fallback geometry:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function Model(props: ModelProps) {
  return (
    <ModelErrorBoundary fallback={<ModelFallback {...props} />}>
      <Suspense fallback={<ModelFallback {...props} />}>
        <ModelWithGLTF {...props} />
      </Suspense>
    </ModelErrorBoundary>
  );
}

type SceneProps = {
  [key: string]: unknown;
};

export const Scene = (props: SceneProps) => {
  const [accent, click] = useReducer(
    (state: number) => ++state % accents.length,
    0
  );
  const connectors = useMemo(() => shuffle(accent), [accent]);
  return (
    <Canvas
      onClick={click}
      shadows
      dpr={[1, 1.5]}
      gl={{ antialias: false }}
      camera={{ position: [0, 0, 15], fov: 17.5, near: 1, far: 20 }}
      {...props}
    >
      <color attach='background' args={['#141622']} />
      <ambientLight intensity={0.4} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        intensity={1}
        castShadow
      />
      <Physics /*debug*/ gravity={[0, 0, 0]}>
        <Pointer />
        {
          connectors.map((connectorProps, i) => (
            <Connector key={i} {...connectorProps} />
          )) /* prettier-ignore */
        }
        <Connector position={[10, 10, 5]}>
          <Model>
            <MeshTransmissionMaterial
              clearcoat={1}
              thickness={0.1}
              anisotropicBlur={0.1}
              chromaticAberration={0.1}
              samples={8}
              resolution={512}
            />
          </Model>
        </Connector>
      </Physics>
      <EffectComposer enableNormalPass={false} multisampling={8}>
        <N8AO distanceFalloff={1} aoRadius={1} intensity={4} />
      </EffectComposer>
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form='circle'
            intensity={4}
            rotation-x={Math.PI / 2}
            position={[0, 5, -9]}
            scale={2}
          />
          <Lightformer
            form='circle'
            intensity={2}
            rotation-y={Math.PI / 2}
            position={[-5, 1, -1]}
            scale={2}
          />
          <Lightformer
            form='circle'
            intensity={2}
            rotation-y={Math.PI / 2}
            position={[-5, -1, -1]}
            scale={2}
          />
          <Lightformer
            form='circle'
            intensity={2}
            rotation-y={-Math.PI / 2}
            position={[10, 1, 0]}
            scale={8}
          />
        </group>
      </Environment>
    </Canvas>
  );
};
