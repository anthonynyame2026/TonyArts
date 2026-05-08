'use client'

import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'

const instagramPosts = [
  {
    id: 1,
    imageUrl: '/images/insta-1.jpeg',
    likes: '2,450',
  },
  {
    id: 2,
    imageUrl: '/images/insta-2.jpeg',
    likes: '3,120',
  },
  {
    id: 3,
    imageUrl: '/images/insta-3.jpeg',
    likes: '1,890',
  },
  {
    id: 4,
    imageUrl: '/images/insta-4.jpeg',
    likes: '4,210',
  },
  {
    id: 5,
    imageUrl: '/images/insta-5.jpeg',
    likes: '2,780',
  },
  {
    id: 6,
    imageUrl: '/images/insta-6.jpeg',
    likes: '3,560',
  },
]

function InstagramCard({ post, index }: { post: typeof instagramPosts[0]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
  // 3D tilt effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const springConfig = { stiffness: 300, damping: 30 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.a
      ref={ref}
      href="https://instagram.com"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 50, rotateX: 20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative aspect-square overflow-hidden group block"
      style={{ perspective: '800px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative w-full h-full"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        <motion.img
          src={post.imageUrl}
          alt={`Instagram post ${post.id}`}
          className="w-full h-full object-cover"
          animate={{
            scale: isHovered ? 1.15 : 1,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        
        {/* 3D Overlay */}
        <motion.div 
          className="absolute inset-0 bg-foreground/70 flex items-center justify-center"
          style={{ translateZ: 30 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div 
            className="flex items-center gap-2 text-primary-foreground"
            style={{ translateZ: 50 }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ 
              y: isHovered ? 0 : 20, 
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <motion.svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="currentColor"
              animate={{ 
                scale: isHovered ? [1, 1.2, 1] : 1,
              }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </motion.svg>
            <span className="text-sm font-medium">{post.likes}</span>
          </motion.div>
        </motion.div>

        {/* Glossy shine effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)',
            translateZ: 60,
          }}
          animate={{
            opacity: isHovered ? 0.8 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.a>
  )
}

export function InstagramFeed() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section className="py-24 md:py-32 border-t border-border/50">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Header with 3D animation */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40, rotateX: 15 }}
          animate={isHeaderInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 40, rotateX: 15 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-12 md:mb-16"
          style={{ perspective: '1000px' }}
        >
          <motion.span 
            className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Follow Us
          </motion.span>
          <motion.h2 
            className="font-serif text-3xl md:text-4xl font-light tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            Anthony Nyame(Tony Arts)  
          </motion.h2>
          <motion.p 
            className="mt-4 text-sm text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Join our community and discover the world of Maison Elegance
          </motion.p>
        </motion.div>

        {/* Instagram Grid with 3D cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {instagramPosts.map((post, index) => (
            <InstagramCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
