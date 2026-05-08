'use client'

import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

export function Story() {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef(null)
  const isTextInView = useInView(textRef, { once: true, margin: '-20%' })
  const [isImageHovered, setIsImageHovered] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const imageRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-5, 0, 5])
  const floatY = useTransform(scrollYProgress, [0, 1], [0, -30])
  
  // 3D tilt for image
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { stiffness: 150, damping: 20 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return
    const rect = imageRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsImageHovered(false)
  }

  // Animated counter
  const [count, setCount] = useState(0)
  const countRef = useRef(null)
  const isCountInView = useInView(countRef, { once: true })

  useEffect(() => {
    if (isCountInView) {
      let start = 0
      const end = 25
      const duration = 2000
      const increment = end / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)
      
      return () => clearInterval(timer)
    }
  }, [isCountInView])

  return (
    <section id="about" ref={containerRef} className="py-32 md:py-48 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image Column with 3D effects */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -80, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative aspect-[3/4] overflow-hidden"
            style={{ perspective: '1200px' }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsImageHovered(true)}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div 
              style={{ 
                y: imageY,
                rotateY: isImageHovered ? rotateY : imageRotateY,
                rotateX: isImageHovered ? rotateX : 0,
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-0"
            >
              <motion.img
                src="/images/story-main.jpeg"
                alt="Atelier craftsmanship"
                className="w-full h-[130%] object-cover"
                animate={{
                  scale: isImageHovered ? 1.05 : 1,
                }}
                transition={{ duration: 0.8 }}
              />
              
              {/* Glossy overlay */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)',
                  translateZ: 30,
                }}
                animate={{
                  opacity: isImageHovered ? 1 : 0.5,
                }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
            
            {/* 3D Floating Accent */}
            <motion.div
              ref={countRef}
              initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ 
                y: floatY,
                perspective: '800px',
                transformStyle: 'preserve-3d',
              }}
              className="absolute -bottom-8 -right-8 md:-right-16 w-48 md:w-64 h-48 md:h-64 bg-accent/10 backdrop-blur-md flex items-center justify-center"
            >
              <motion.div 
                className="text-center"
                animate={{
                  rotateY: [0, 5, 0, -5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.span 
                  className="font-serif text-5xl md:text-6xl font-light block"
                  style={{ translateZ: 40 }}
                >
                  {count}
                </motion.span>
                <motion.span 
                  className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-2 block"
                  style={{ translateZ: 20 }}
                >
                  Years of<br />Excellence
                </motion.span>
              </motion.div>
              
              {/* Decorative border animation */}
              <motion.div
                className="absolute inset-0 border border-accent/30"
                animate={{
                  scale: [1, 1.02, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>

            {/* Corner decorations */}
            <motion.div
              className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-accent/30"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6 }}
            />
          </motion.div>

          {/* Text Column with 3D reveal */}
          <motion.div
            ref={textRef}
            style={{ y: textY, perspective: '1000px' }}
            className="lg:pl-12"
          >
            <motion.div
              initial={{ opacity: 0, y: 50, rotateX: 15 }}
              animate={isTextInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: 15 }}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.span 
                className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6 block"
                initial={{ opacity: 0, x: -20 }}
                animate={isTextInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Our Story
              </motion.span>
              <motion.h2 
                className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-tight"
                initial={{ opacity: 0, y: 40 }}
                animate={isTextInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 1, delay: 0.1 }}
              >
                Where tradition
                <br />
                <motion.span 
                  className="italic inline-block"
                  whileHover={{ 
                    scale: 1.02,
                    rotateY: 5,
                    textShadow: '4px 4px 8px rgba(0,0,0,0.1)',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  meets innovation
                </motion.span>
              </motion.h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isTextInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mt-8 space-y-6 text-muted-foreground leading-relaxed"
            >
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isTextInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Rooted in the heart of Accra, Maison Elegance stands as a testament 
                to the timeless majesty of African royalty.
                 Our atelier celebrates the pulse of the continent, uniting master weavers and artisans who honor the sacred traditions of our ancestors while weaving in the spirit of the modern world.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isTextInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Every garment is a masterpiece of Ghanaian excellence—from the rhythmic precision of the loom to the final, hand-finished detail. For us, luxury isn't a display; it is the quiet dignity of a legacy well-worn.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isTextInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mt-12 flex flex-col sm:flex-row gap-6"
              style={{ perspective: '800px' }}
            >
              <motion.a
                href="#"
                whileHover={{ 
                  scale: 1.05, 
                  rotateX: -8,
                  boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-foreground text-background text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-500"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <span style={{ translateZ: 15 }}>Discover More</span>
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ x: 8, rotateY: -5 }}
                className="inline-flex items-center justify-center gap-3 text-xs tracking-[0.2em] uppercase hover:text-accent transition-colors duration-300"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <span>Visit Our Atelier</span>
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
        </div>
      </div>
    </section>
  )
}
