import { motion } from 'motion/react'
import { RevealGroup, RevealItem } from '../animation/Reveal'
import { scaleIn } from '../animation/presets'
import { images } from '../data/site'
import { SectionHead } from './SectionHead'

export function Gallery() {
  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <SectionHead eyebrow="The lookbook" title="Style in every detail.">
          A glimpse of the grooming experience. Replace these sample photos with your own salon and
          customer work.
        </SectionHead>
        <RevealGroup className="gallery-grid" gap={0.1}>
          {images.gallery.map((img, i) => (
            <RevealItem key={img.src} variants={scaleIn} className={i === 0 ? 'tall' : undefined}>
              <motion.figure className="tile" whileHover="hover" initial="rest">
                <motion.img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
                  transition={{ duration: 0.6 }}
                />
              </motion.figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
