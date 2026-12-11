import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react'

export const IMG = import.meta.env.BASE_URL + 'img/'

export function Img({
  name, alt, className, eager, style, mobile,
}: { name: string; alt: string; className?: string; eager?: boolean; style?: CSSProperties; mobile?: string }) {
  return (
    <picture>
      {mobile && <source media="(max-width: 800px)" srcSet={`${IMG}${mobile}.webp`} type="image/webp" />}
      <source srcSet={`${IMG}${name}.webp`} type="image/webp" />
      <img
        src={`${IMG}${name}.jpg`}
        alt={alt}
        className={className}
        style={style}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        draggable={false}
        {...(eager ? { fetchpriority: 'high' } : {})}
      />
    </picture>
  )
}

export const Arrow = ({ size = 16 }: { size?: number }) => (
  <svg className="ar" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)

export const Plus = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.4" /></svg>
)

export function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null)
  const [inView, set] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { set(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { set(true); io.disconnect() } },
      { threshold, rootMargin: '0px 0px -6% 0px' },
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
      className={`${img ? 'rv-img' : 'rv'} ${inView ? 'in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

export function useSeo(title: string, description: string, path = '/') {
  useEffect(() => {
    document.title = title
    const set = (sel: string, attr: string, val: string) => document.head.querySelector(sel)?.setAttribute(attr, val)
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    set('link[rel="canonical"]', 'href', 'https://ibrahimovic.ba' + path)
  }, [title, description, path])
}

export function encodeForm(data: Record<string, string>) {
  return Object.keys(data).map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k])).join('&')
}
