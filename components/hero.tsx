'use client'

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 15])
  
  // Mouse parallax for 3D depth effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { stiffness: 100, damping: 30 }
  const rotateXSpring = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig)
  const rotateYSpring = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      mouseX.set((clientX / innerWidth) - 0.5)
      mouseY.set((clientY / innerHeight) - 0.5)
      setMousePosition({ x: clientX, y: clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Floating particles data
  const [particles, setParticles] = useState<{ id: number; size: number; x: number; y: number; duration: number; delay: number; randomX: number }[]>([])

  useEffect(() => {
    setParticles(Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 5,
      randomX: Math.random() * 50 - 25,
    })))
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden" style={{ perspective: '1500px' }}>
      {/* Floating Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-accent/30"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, particle.randomX, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Video/Image Background with 3D Parallax */}
      <motion.div 
        style={{ 
          y, 
          scale,
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          transformStyle: 'preserve-3d',
        }}
        className="absolute inset-0 origin-center"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background z-10" />
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/images/hero-poster.jpg"
        >
          <source src="/images/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Fallback Image */}
        <img
          src="/images/hero-poster.jpg"
          alt="Fashion editorial"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </motion.div>

      {/* Layered 3D Content Overlay */}
      <motion.div 
        style={{ 
          opacity,
          rotateX,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6"
      >
        {/* Background blur layer */}
        <motion.div
          style={{ translateZ: -100 }}
          className="absolute inset-0 backdrop-blur-[2px]"
        />
        
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ translateZ: 50 }}
        >
          <span className="text-xs tracking-[0.4em] uppercase text-foreground/70 mb-6 block">
            Spring/Summer 2026
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 80, rotateX: 25 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ translateZ: 100, transformStyle: 'preserve-3d' }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight max-w-4xl text-balance"
        >
          <motion.span
            className="inline-block"
            whileHover={{ 
              scale: 1.02,
              textShadow: '0 20px 40px rgba(0,0,0,0.3)',
            }}
          >
            Timeless elegance
          </motion.span>
          <br />
          <motion.span 
            className="italic inline-block"
            whileHover={{ 
              scale: 1.02,
              rotateY: 5,
            }}
          >
            redefined
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ translateZ: 60 }}
          className="mt-8 text-sm md:text-base tracking-wide text-foreground/70 max-w-md leading-relaxed"
        >
          Discover our latest collection where modern sophistication
          meets artisanal craftsmanship
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ translateZ: 80 }}
          className="mt-12"
        >
          <motion.a
            href="#collections"
            whileHover={{ 
              scale: 1.05, 
              rotateX: -5,
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
            }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 border border-foreground/30 text-xs tracking-[0.2em] uppercase hover:bg-foreground hover:text-background transition-all duration-500 backdrop-blur-sm bg-background/10"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span style={{ translateZ: 20 }}>Explore Collection</span>
            <motion.svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </motion.svg>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* 3D Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
        style={{ perspective: '500px' }}
      >
        <motion.div
          animate={{ 
            y: [0, 8, 0],
            rotateX: [0, 10, 0],
          }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/50">Scroll</span>
          <div className="w-px h-12 bg-foreground/30 relative overflow-hidden">
            <motion.div
              animate={{ y: [-48, 48] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="absolute w-full h-1/2 bg-foreground/70"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Corner accent decorations */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute top-20 left-20 w-32 h-32 border border-accent/20 hidden lg:block"
        style={{ 
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-32 right-20 w-24 h-24 border border-accent/20 hidden lg:block"
        style={{ 
          transform: `translate(${mousePosition.x * -0.03}px, ${mousePosition.y * -0.03}px) rotate(45deg)`,
        }}
      />
    </section>
  )
}
