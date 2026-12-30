import type { Project } from '../types'

export default function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'rental') return <div className="preview rental-preview"><span className="preview-label">fayaz / drive</span><div className="road" /><div className="car"><i /><i /></div><div className="rental-stat">APR<br /><b>12</b></div></div>
  if (type === 'inventory') return <div className="preview inventory-preview"><div className="preview-label">inventory / 01</div><div className="bar-group"><i /><i /><i /><i /></div><div className="table-lines"><span /><span /><span /><span /></div><div className="inventory-dot" /></div>
  if (type === 'commerce') return <div className="preview commerce-preview"><span className="preview-label">store / browse</span><div className="product-grid"><i>01</i><i>02</i><i>03</i><i>04</i></div><div className="cart-pill">cart <b>02</b></div></div>
  if (type === 'blog') return <div className="preview blog-preview"><span className="preview-label">notes / signal</span><div className="blog-title">Thinking in<br />systems.</div><div className="blog-lines"><i /><i /><i /></div></div>
  return <div className="preview portfolio-preview"><span className="preview-label">portfolio / archive</span><div className="portfolio-orbit"><i /><i /><i /></div><div className="portfolio-copy">BUILD<br /><em>with intent.</em></div></div>
}
