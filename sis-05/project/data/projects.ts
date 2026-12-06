export type ProjectCategory = 'security' | 'products' | 'community'
export type ProjectStatus = 'production' | 'beta' | 'open-source'

export interface Project {
  id: string
  i18nKey: string
  category: ProjectCategory
  tags: string[]
  status: ProjectStatus
  nda: boolean
  url?: string
  image?: string
  instagram?: string
}

export const projects: Project[] = [
  { id: 'pkcs11', i18nKey: 'pkcs11', category: 'security', tags: ['Go', 'CGO', 'HSM'], status: 'production', nda: true },
  { id: 'fido2', i18nKey: 'fido2', category: 'security', tags: ['Java', 'WebAuthn'], status: 'production', nda: true },
  { id: 'vpn', i18nKey: 'vpn', category: 'security', tags: ['Go'], status: 'production', nda: true },
  { id: 'cashually', i18nKey: 'cashually', category: 'products', tags: ['Next.js', 'iOS'], status: 'beta', nda: false, url: 'https://cashually.site', image: '/images/projects/cashually.png', instagram: 'https://www.instagram.com/cashually.app/' },
  { id: 'mochiron-auction', i18nKey: 'mochiron_auction', category: 'products', tags: ['Nuxt.js'], status: 'production', nda: false, url: 'https://mochironauction.com', image: '/images/projects/mochironauction.png' },
  { id: 'mochiron-cars', i18nKey: 'mochiron_cars', category: 'products', tags: ['Next.js', 'Directus'], status: 'production', nda: false, image: '/images/projects/mochironcars.png' },
  { id: 'jaisite', i18nKey: 'jaisite', category: 'products', tags: ['Next.js'], status: 'open-source', nda: false, url: 'https://jai-site.kz' },
  { id: 'analizy', i18nKey: 'analizy', category: 'products', tags: ['Django'], status: 'production', nda: false, image: '/images/projects/analizy.png' },
  { id: 'almacup', i18nKey: 'almacup', category: 'community', tags: [], status: 'production', nda: false, url: 'https://almacup.kz', image: '/images/projects/almacup.png' },
  { id: 'nairi', i18nKey: 'nairi', category: 'community', tags: [], status: 'production', nda: false, url: 'https://nairi.kz', image: '/images/projects/nairi.png' },
]
