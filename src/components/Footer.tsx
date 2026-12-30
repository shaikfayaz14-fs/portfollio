import { Download } from 'lucide-react'
import { RESUME_PATH } from '../data/site'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <a className="brand" href="#top"><span>SF</span><b>Shaik Fayaz</b></a>
        <p>© {new Date().getFullYear()} · Built with focus and curiosity.</p>
        <a href={RESUME_PATH} download>Download resume <Download size={15} /></a>
      </div>
    </footer>
  )
}
