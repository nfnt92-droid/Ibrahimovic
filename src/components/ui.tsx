export const IMG = import.meta.env.BASE_URL + 'img/'
import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react'

export function Img({
  name, alt, className, sizes, eager, style, mobile,
}: { name: string; alt: string; className?: string; sizes?: string; eager?: boolean; style?: CSSProperties; mobile?: string }) {
  return (
    <picture>
      {mobile && <source media="(max-width: 800px)" srcSet={`${IMG}${mobile}.webp`} type="image/webp" />}
      <source srcSet={`${IMG}${name}.webp`} type="image/webp" sizes={sizes} />
      <img
        src={`${IMG}${name}.jpg`}
        alt={alt}
        className={className}
        style={style}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        {...(eager ? { fetchpriority: 'high' } : {})}
      />
    </picture>
  )
}

export const Arrow = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const Phone = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
)

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [inView, set] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { set(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { set(true); io.disconnect() } },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

export function Reveal({
  children, className = '', delay = 0, as: Tag = 'div', img,
}: { children: ReactNode; className?: string; delay?: number; as?: any; img?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <Tag
      ref={ref}
      className={`${img ? 'reveal-img' : 'reveal'} ${inView ? 'in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

export function useSeo(title: string, description: string, path = '/') {
  useEffect(() => {
    document.title = title
    const set = (sel: string, attr: string, val: string) => {
      const el = document.head.querySelector(sel)
      if (el) el.setAttribute(attr, val)
    }
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    set('link[rel="canonical"]', 'href', 'https://ibrahimovic.ba' + path)
  }, [title, description, path])
}

export function encodeForm(data: Record<string, string>) {
  return Object.keys(data).map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k])).join('&')
}
