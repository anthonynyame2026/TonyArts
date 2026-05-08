'use client'

import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useRef, useState } from 'react'

interface LookbookItem {
  id: number
  title: string
  subtitle: string
  imageUrl: string
  position: 'left' | 'right' | 'center'
  size: 'large' | 'medium' | 'small'
}

const lookbookItems: LookbookItem[] = [
  {
    id: 1,
    title: 'The Art of Draping',
    subtitle: 'Where architecture meets fabric',
    imageUrl: '/images/lookbook-1.jpeg',
    position: 'left',
    size: 'large',
  },
  {
    id: 2,
    title: 'Monochrome Poetry',
    subtitle: 'Simplicity speaks volumes',
    imageUrl: '/images/lookbook-2.jpeg',
    position: 'right',
    size: 'medium',
  },
  {
    id: 3,
    title: 'Evening Whispers',
    subtitle: 'When night falls, elegance rises',
    imageUrl: '/images/lookbook-3.jpeg',
    position: 'center',
    size: 'large',
  },
  {
    id: 4,
    title: 'Texture Tales',
    subtitle: 'The language of luxury',
    imageUrl: '/images/lookbook-4.jpg',
    position: 'left',
    size: 'small',
  },
  {
    id: 5,
    title: 'Modern Heritage',
    subtitle: 'Tradition reimagined',
    imageUrl: '/images/lookbook-5.jpeg',
    position: 'right',
    size: 'medium',
  },
]

function LookbookImage({ item, index }: { item: LookbookItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const isInView = useInView(ref, { once: true, margin: '-15%' })
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ['15%', '-15%'])
  const rotateZ = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2])
  const scale3d = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])

  // 3D tilt on hover
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { stiffness: 200, damping: 25 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  const sizeClasses = {
    large: 'md:col-span-8 aspect-[4/5] md:aspect-[16/10]',
    medium: 'md:col-span-5 aspect-[3/4]',
    small: 'md:col-span-4 aspect-square',
  }

  const positionClasses = {
    left: 'md:col-start-1',
    right: 'md:col-start-8',
    center: 'md:col-start-3',
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100, rotateX: 20 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 100, rotateX: 20 }}
      transition={{ duration: 1.1, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`relative overflow-hidden group ${sizeClasses[item.size]} ${positionClasses[item.position]}`}
      style={{ perspective: '1200px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div 
        style={{ 
          y, 
          rotateZ,
          scale: scale3d,
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        className="absolute inset-0"
      >
        {/* Image with 3D depth layers */}
        <motion.img
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-[130%] object-cover"
          style={{ translateZ: 0 }}
          animate={{
            scale: isHovered ? 1.08 : 1,
          }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        
        {/* Glossy reflection overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)`,
            translateZ: 50,
          }}
          animate={{
            opacity: isHovered ? 1 : 0.3,
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
      
      {/* 3D Gradient Overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent"
        style={{ translateZ: 60 }}
        animate={{
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.5 }}
      />
      
      {/* 3D Floating Content */}
      <motion.div
        initial={{ opacity: 0, y: 30, translateZ: 0 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          y: isHovered ? 0 : 30,
          translateZ: isHovered ? 80 : 0,
        }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-primary-foreground"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.span 
          className="text-[10px] tracking-[0.3em] uppercase opacity-80 block mb-2"
          style={{ translateZ: 20 }}
        >
          {item.subtitle}
        </motion.span>
        <motion.h3 
          className="font-serif text-2xl md:text-3xl tracking-wide"
          style={{ translateZ: 40 }}
        >
          {item.title}
        </motion.h3>
        
        {/* Explore link with 3D effect */}
        <motion.div
          className="mt-4"
          style={{ translateZ: 60 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -20 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <span className="text-xs tracking-[0.2em] uppercase flex items-center gap-2 cursor-pointer hover:gap-4 transition-all duration-300">
            Explore
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </span>
        </motion.div>
      </motion.div>

      {/* Corner accent elements */}
      <motion.div
        className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-primary-foreground/50"
        style={{ translateZ: 100 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.5,
        }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-primary-foreground/50"
        style={{ translateZ: 100 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.5,
        }}
        transition={{ duration: 0.3, delay: 0.05 }}
      />
    </motion.div>
  )
}

export function Lookbook() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section id="lookbook" className="py-32 md:py-48 bg-secondary/50">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Header with 3D animation */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 60, rotateX: 15 }}
          animate={isHeaderInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 60, rotateX: 15 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-20 md:mb-32 max-w-2xl"
          style={{ perspective: '1000px' }}
        >
          <motion.span 
            className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4 block"
            initial={{ opacity: 0, x: -20 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Lookbook
          </motion.span>
          <motion.h2 
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            A Visual Journey
          </motion.h2>
          <motion.p 
            className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Explore our editorial vision through carefully curated imagery 
            that captures the essence of modern luxury and timeless style.
          </motion.p>
        </motion.div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {lookbookItems.map((item, index) => (
            <LookbookImage key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Explore Link with 3D hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 md:mt-32 flex justify-end"
          style={{ perspective: '600px' }}
        >
          <motion.a
            href="#"
            whileHover={{ 
              x: 10, 
              rotateY: -5,
              textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
            }}
            className="inline-flex items-center gap-4 text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors duration-300"
            style={{ transformStyle: 'preserve-3d' }}
          >
            View Full Lookbook
            <motion.svg 
              width="24" 
              height="24" 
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
      </div>
    </section>
  )
}
