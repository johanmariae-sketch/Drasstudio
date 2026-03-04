import { useEffect, useRef } from 'react'
import { ArrowRight, Phone, Mail } from 'lucide-react'
import { gsap } from '../utils/animations'

export default function Contact() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal > *', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative bg-ivory overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Left - CTA */}
        <div className="contact-reveal flex flex-col justify-center px-8 md:px-20 py-20 bg-obsidian">
          <span className="font-mono text-[11px] tracking-[0.2em] text-terra uppercase">
            Contacto
          </span>

          <h2 className="mt-6 font-inter font-extralight text-4xl md:text-[4rem] leading-[1.05] tracking-[-0.03em] text-ivory">
            Hagamos algo{' '}
            <em className="font-playfair italic font-normal text-terra">
              extraordinario.
            </em>
          </h2>

          <p className="mt-6 text-ivory/50 leading-relaxed max-w-md">
            Tu proyecto merece atencion personalizada. Escribenos para una
            consulta sin compromiso con nuestro equipo de diseno.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href="https://wa.me/18096148944"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-terra text-obsidian font-medium text-sm tracking-[0.05em] uppercase hover:bg-terra-light transition-colors"
            >
              <Phone size={16} />
              WhatsApp
            </a>
            <a
              href="mailto:dras_@outlook.com"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-ivory/20 text-ivory font-medium text-sm tracking-[0.05em] uppercase hover:border-ivory/50 transition-colors"
            >
              Email
              <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* Right - Details */}
        <div className="contact-reveal flex flex-col justify-center px-8 md:px-20 py-20">
          <div className="space-y-12">
            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] text-sage-dark uppercase mb-3">
                Email
              </h4>
              <a
                href="mailto:dras_@outlook.com"
                className="font-inter text-xl md:text-2xl text-obsidian hover:text-terra transition-colors"
              >
                dras_@outlook.com
              </a>
            </div>

            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] text-sage-dark uppercase mb-3">
                Telefono
              </h4>
              <a
                href="tel:+18096148944"
                className="font-inter text-xl md:text-2xl text-obsidian hover:text-terra transition-colors"
              >
                +1 (809) 614-8944
              </a>
            </div>

            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] text-sage-dark uppercase mb-3">
                Instagram
              </h4>
              <a
                href="https://www.instagram.com/drasstudio/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter text-xl md:text-2xl text-obsidian hover:text-terra transition-colors"
              >
                @drasstudio
              </a>
            </div>

            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] text-sage-dark uppercase mb-3">
                Ubicacion
              </h4>
              <p className="font-inter text-xl md:text-2xl text-obsidian">
                Santo Domingo, RD
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
