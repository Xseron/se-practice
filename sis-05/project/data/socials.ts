export interface SocialLink {
  name: string
  url: string
  icon: string
}

export const socials: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/Xseron', icon: 'mdi:github' },
  { name: 'Habr', url: 'https://habr.com/en/users/Xseron/', icon: 'simple-icons:habr' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/david-torossyan/', icon: 'mdi:linkedin' },
  { name: 'Instagram', url: 'https://www.instagram.com/_davidster_/', icon: 'mdi:instagram' },
  { name: 'Threads', url: 'https://www.threads.com/@_davidster_', icon: 'simple-icons:threads' },
]

export const tgChannel = {
  name: 'Заметки Сумашедшего',
  url: 'https://t.me/DavidCoding',
}
