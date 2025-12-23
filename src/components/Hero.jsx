import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import CanvasLoader from './CanvasLoader';
import { motion } from 'framer-motion';
import { DesktopModel } from './DesktopModel';

const Hero = () => {
    return (
        <div className='flex flex-col items-center justify-center h-[85vh] overflow-hidden relative '>
            {/* Moving text */}
            {/* Canvas Container */}
            <div className='w-full h-[100vh] absolute flex justify-center items-center top-[30px]'>
            <Canvas className='h-full'>
                    <Suspense fallback={<CanvasLoader />}>
                        {/* Perspective Camera */}
                        <PerspectiveCamera makeDefault position={[0, 0, 30]} />
                        {/* OrbitControls with autoRotate enabled */}
                        <OrbitControls
                            enableZoom={true}
                            enablePan={false} // Disable manual panning to avoid interruptions
                            enableRotate={true}
                            autoRotate={true} // Enables automatic rotation
                            autoRotateSpeed={1.5} // Control the speed of automatic rotation
                        />
                        {/* 3D Model */}
                        <DesktopModel scale={1.3} position={[0, -6, 0]} rotation={[0, 220,0]} />
                        {/* Lighting */}
                        <ambientLight intensity={1} />
                        <directionalLight position={[10, 10, 10]} intensity={0.5} />
                    </Suspense>
                </Canvas>
            </div>
        </div>
    );
};

export default Hero;
