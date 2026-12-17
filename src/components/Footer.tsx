import { MessageCircle } from 'lucide-react'
import { siteConfig, whatsappLink } from '../config'
import { Logo } from './ui'

const company = [['About Us', '#about'], ['Our Services', '#services'], ['Our Work', '#work'], ['Pricing', '#pricing'], ['Contact', '#contact']]
const svc = [['Website Development', '#pkg-business'], ['Digital Catalogues', '#pkg-catalogue'], ['Creative Design', '#pkg-creative'], ['Branding', '#pkg-branding'], ['Invitations', '#individual']]

const Instagram = ({ size = 16 }: { size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" /></svg>
)
const Linkedin = ({ size = 16 }: { size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10.5V16M8 7.8v.01M12 16v-5.5M12 13c0-1.5 1-2.5 2.3-2.5S16.5 11.5 16.5 13V16" /></svg>
)

export default function Footer() {
  const social = [
    { label: 'Instagram', href: siteConfig.social.instagram, Icon: Instagram },
    { label: 'LinkedIn', href: siteConfig.social.linkedin, Icon: Linkedin },
    { label: 'WhatsApp', href: whatsappLink('Hello Offscript Studio'), Icon: MessageCircle },
  ]
  const List = ({ title, items }: { title: string; items: string[][] }) => (
    <div>
      <h2 className="mb-4 text-sm font-medium text-muted-dark">{title}</h2>
      <ul className="space-y-2.5">
        {items.map(([l, h]) => (<li key={l}><a href={h} className="text-[0.95rem] text-paper/90 underline-offset-4 hover:text-orange hover:underline">{l}</a></li>))}
      </ul>
    </div>
  )
  return (
    <footer className="on-dark overflow-hidden border-t border-paper/15 bg-ink text-paper">
      <div className="wrap grid gap-12 pb-12 pt-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <a href="#home" aria-label="Offscript Studio — back to top"><Logo dark /></a>
          <p className="mt-5 font-display text-2xl font-semibold" style={{ fontStretch: '90%' }}>Design. Develop. Deliver.</p>
          <p className="mt-4 max-w-sm text-[0.95rem] text-paper/70">Creative digital solutions for businesses looking to build their online presence and brand identity.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          <List title="Company" items={company} />
          <List title="Services" items={svc} />
          <div className="col-span-2 sm:col-span-1">
            <h2 className="mb-4 text-sm font-medium text-muted-dark">Social media</h2>
            <ul className="space-y-2.5">
              {social.map(({ label, href, Icon }) => (
                <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-[0.95rem] text-paper/90 underline-offset-4 hover:text-orange hover:underline"><Icon size={16} strokeWidth={1.5} aria-hidden />{label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="wrap border-t border-paper/15 py-6 text-sm text-muted-dark">
        <p>© 2026 Offscript Studio. All Rights Reserved.</p>
      </div>
      <p aria-hidden className="display select-none whitespace-nowrap text-center text-[14vw] leading-[0.8] text-paper/[0.06]">Offscript Studio</p>
    </footer>
  )
}
