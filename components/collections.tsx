'use client'

import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'

interface Product {
  id: number
  name: string
  price: string
  category: string
  imageUrl: string
  hoverImageUrl: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Silk Drape Dress',
    price: ' ',
    category: 'Dresses',
    imageUrl: '/images/collection-1.jpg',
    hoverImageUrl: '/images/collection-1.jpg',
  },
  {
    id: 2,
    name: 'Tailored Wool Blazer',
    price: ' ',
    category: 'Outerwear',
    imageUrl: '/images/collection-2.jpeg',
    hoverImageUrl: '/images/collection-2-hover.jpeg',
  },
  {
    id: 3,
    name: 'Cashmere Knit',
    price: ' ',
    category: 'Knitwear',
    imageUrl: '/images/collection-3.jpg',
    hoverImageUrl: '/images/collection-3-hover.jpeg',
  },
  {
    id: 4,
    name: 'Leather Trench',
    price: ' ',
    category: 'Outerwear',
    imageUrl: '/images/collection-4.jpeg',
    hoverImageUrl: '/images/collection-4-hover.jpeg',
  },
  {
    id: 5,
    name: 'Pleated Midi Skirt',
    price: ' ',
    category: 'Bottoms',
    imageUrl: '/images/collection-5.jpeg',
    hoverImageUrl: '/images/collection-5-hover.jpeg',
  },
  {
    id: 6,
    name: 'Evening Gown',
    price: ' ',
    category: 'Dresses',
    imageUrl: '/images/collection-6.jpeg',
    hoverImageUrl: '/images/collection-6-hover.jpeg',
  },
]

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // 3D tilt effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { stiffness: 300, damping: 30 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), springConfig)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), springConfig)
  const scale = useSpring(isHovered ? 1.05 : 1, springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) / rect.width)
    y.set((e.clientY - centerY) / rect.height)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 80, rotateX: 15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 80, rotateX: 15 }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
      style={{ perspective: '1200px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <a href="#" className="block">
        <motion.div 
          className="relative aspect-[3/4] overflow-hidden bg-secondary mb-6"
          style={{ 
            rotateX,
            rotateY,
            scale,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Glossy shine effect */}
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${50 + x.get() * 100}% ${50 + y.get() * 100}%, rgba(255,255,255,0.15) 0%, transparent 50%)`,
              opacity: isHovered ? 1 : 0,
            }}
            animate={{
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Primary Image */}
          <motion.img
            src={product.imageUrl}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ translateZ: 0 }}
            animate={{ 
              opacity: isHovered ? 0 : 1, 
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
          
          {/* Hover Image with 3D depth */}
          <motion.img
            src={product.hoverImageUrl}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ translateZ: 20 }}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              scale: isHovered ? 1 : 1.1,
            }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
          
          {/* 3D floating Quick Add Button */}
          <motion.div
            initial={{ opacity: 0, y: 30, translateZ: 0 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              y: isHovered ? 0 : 30,
              translateZ: isHovered ? 50 : 0,
            }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute bottom-6 left-6 right-6"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.button
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 20px 40px -10px rgba(0,0,0,0.3)',
              }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3.5 bg-background/95 backdrop-blur-md text-foreground text-xs tracking-[0.15em] uppercase hover:bg-foreground hover:text-background transition-colors duration-300"
            >
              Quick Add
            </motion.button>
          </motion.div>

          {/* Corner accent */}
          <motion.div
            className="absolute top-4 right-4 w-8 h-8 border-t border-r border-accent/40"
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 0.5,
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        <motion.div 
          className="space-y-2"
          style={{ translateZ: 30 }}
        >
          <motion.span 
            className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground block"
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {product.category}
          </motion.span>
          <motion.h3 
            className="font-serif text-lg tracking-wide group-hover:text-accent transition-colors duration-300"
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            {product.name}
          </motion.h3>
          <motion.p 
            className="text-sm text-foreground/70"
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {product.price}
          </motion.p>
        </motion.div>
      </a>
    </motion.article>
  )
}

export function Collections() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section id="collections" className="py-32 md:py-48 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1800px] mx-auto">
        {/* Section Header with 3D entrance */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 60, rotateX: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 60, rotateX: 20 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-20 md:mb-32"
          style={{ perspective: '1000px' }}
        >
          <motion.span 
            className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            New Arrivals
          </motion.span>
          <motion.h2 
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-tight"
            initial={{ opacity: 0, y: 40, rotateX: 15 }}
            animate={isHeaderInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 40, rotateX: 15 }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            Latest Collection
          </motion.h2>
          <motion.p 
            className="mt-6 text-sm md:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Discover pieces crafted with meticulous attention to detail, 
            where every stitch tells a story of artisanal excellence
          </motion.p>
        </motion.div>

        {/* Product Grid - Masonry Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-24">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All Link with 3D hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-20 md:mt-32"
          style={{ perspective: '800px' }}
        >
          <motion.a
            href="#"
            whileHover={{ 
              scale: 1.05, 
              rotateX: -8,
              boxShadow: '0 30px 60px -15px rgba(0,0,0,0.2)',
            }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 border border-foreground/30 text-xs tracking-[0.2em] uppercase hover:bg-foreground hover:text-background transition-all duration-500"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span>View All Pieces</span>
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
      </div>
    </section>
  )
}
