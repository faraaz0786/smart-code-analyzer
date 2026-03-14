'use client';

import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function NodeNetwork() {
    const meshRef = useRef();

    // Create a memoized set of points for the abstract code/node network
    const { positions, colors } = useMemo(() => {
        const pointCount = 100;
        const positions = new Float32Array(pointCount * 3);
        const colors = new Float32Array(pointCount * 3);

        for (let i = 0; i < pointCount; i++) {
            // Scatter points in a wide sphere
            positions[i * 3] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5; // Push slightly back

            // Theme colors: Action Blue, Slate
            const color = new THREE.Color();
            color.setHex(Math.random() > 0.5 ? 0x38bdf8 : 0x1e293b);
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }

        return { positions, colors };
    }, []);

    // Slowly rotate the entire network structure
    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.05;
            meshRef.current.rotation.x += delta * 0.02;
        }
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length / 3}
                    array={positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={colors.length / 3}
                    array={colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.08}
                vertexColors
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

export default function Background3D() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
            {/* Subtle radial gradient overlay to ensure UI readability over the 3D canvas */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,23,42,0)_0%,rgba(15,23,42,1)_100%)] z-10" />

            <Canvas
                camera={{ position: [0, 0, 10], fov: 45 }}
                gl={{ alpha: true, antialias: false }} // antialias false for performance
                dpr={[1, 1.5]} // limit pixel ratio for performance
            >
                <Suspense fallback={null}>
                    <ambientLight intensity={0.5} />

                    {/* Subtle starfield background */}
                    <Stars
                        radius={50}
                        depth={50}
                        count={2000}
                        factor={3}
                        saturation={0}
                        fade
                        speed={0.5}
                    />

                    {/* Main animated node network */}
                    <NodeNetwork />
                </Suspense>
            </Canvas>
        </div>
    );
}
