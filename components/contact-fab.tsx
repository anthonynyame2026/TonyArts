"use client"

import { useState } from "react"
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion"

import { toast } from "sonner"

export function ContactFab() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast.success("Message sent successfully!")
        setFormData({ name: "", email: "", phone: "", message: "" })
        setIsOpen(false)
      } else {
        toast.error("Failed to send message. Please try again.")
      }
    } catch (error) {
      console.error("Error sending message:", error)
      toast.error("An error occurred. Please try again later.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // 3D tilt for the FAB button
  const fabX = useMotionValue(0)
  const fabY = useMotionValue(0)
  const springConfig = { stiffness: 400, damping: 30 }
  const fabRotateX = useSpring(useTransform(fabY, [-0.5, 0.5], [15, -15]), springConfig)
  const fabRotateY = useSpring(useTransform(fabX, [-0.5, 0.5], [-15, 15]), springConfig)

  const handleFabMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    fabX.set((e.clientX - rect.left) / rect.width - 0.5)
    fabY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleFabMouseLeave = () => {
    fabX.set(0)
    fabY.set(0)
  }

  return (
    <>
      {/* 3D Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center bg-foreground text-background shadow-xl transition-colors hover:bg-foreground/90"
        style={{ 
          perspective: '400px',
          rotateX: fabRotateX,
          rotateY: fabRotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ 
          scale: 1, 
          rotate: 0,
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.3)',
        }}
        whileHover={{ 
          scale: 1.1,
          boxShadow: '0 30px 60px -15px rgba(0,0,0,0.4)',
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        onMouseMove={handleFabMouseMove}
        onMouseLeave={handleFabMouseLeave}
        aria-label="Open contact form"
      >
        <motion.div
          animate={{ 
            rotateZ: isOpen ? 90 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <MessageIcon className="h-6 w-6" />
        </motion.div>
        
        {/* Pulse ring animation */}
        <motion.span
          className="absolute inset-0 border-2 border-foreground/30"
          animate={{
            scale: [1, 1.5, 1.5],
            opacity: [0.5, 0, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      </motion.button>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop with blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-foreground/50 backdrop-blur-md"
            />

            {/* 3D Form Modal */}
            <motion.div
              initial={{ 
                opacity: 0, 
                y: 50, 
                scale: 0.9, 
                rotateX: 20,
              }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1, 
                rotateX: 0,
              }}
              exit={{ 
                opacity: 0, 
                y: 50, 
                scale: 0.9, 
                rotateX: -20,
              }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-md bg-background p-8 shadow-2xl sm:w-96"
              style={{ 
                perspective: '1200px',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Decorative corner accents */}
              <motion.div
                className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-accent/50"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-accent/50"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.4 }}
              />

              {/* Close Button */}
              <motion.button
                onClick={() => setIsOpen(false)}
                className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Close contact form"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <CloseIcon className="h-5 w-5" />
              </motion.button>

              {/* Form Header with 3D entrance */}
              <motion.div 
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
              >
                <h3 className="font-serif text-2xl text-foreground">
                  Get in Touch
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  We&apos;d love to hear from you
                </p>
              </motion.div>

              {/* Contact Form with staggered field animations */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                >
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    Name
                  </label>
                  <motion.input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-foreground focus:shadow-[0_0_0_1px_hsl(var(--foreground))]"
                    placeholder="Your name"
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25, duration: 0.4 }}
                >
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    Email
                  </label>
                  <motion.input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-foreground focus:shadow-[0_0_0_1px_hsl(var(--foreground))]"
                    placeholder="your@email.com"
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                >
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    Phone
                  </label>
                  <motion.input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-foreground focus:shadow-[0_0_0_1px_hsl(var(--foreground))]"
                    placeholder="+1 (555) 000-0000"
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                >
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    Message
                  </label>
                  <motion.textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full resize-none border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-foreground focus:shadow-[0_0_0_1px_hsl(var(--foreground))]"
                    placeholder="How can we help you?"
                    whileFocus={{ scale: 1.01 }}
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 w-full bg-foreground px-6 py-3 text-xs uppercase tracking-widest text-background transition-colors hover:bg-foreground/90 disabled:opacity-50"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  whileHover={{ 
                    scale: isSubmitting ? 1 : 1.02,
                    boxShadow: isSubmitting ? 'none' : '0 15px 30px -10px rgba(0,0,0,0.3)',
                  }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <span style={{ translateZ: 10 }}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </span>
                </motion.button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function MessageIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}
