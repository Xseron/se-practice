export interface ExperienceItem {
  i18nKey: string
  company: string
  role: string
  period: string
  earlyStart: boolean
}

export const experience: ExperienceItem[] = [
  { i18nKey: 'gamma', company: 'Gamma Technologies', role: 'Golang Developer', period: 'Oct 2025 - now', earlyStart: false },
  { i18nKey: 'jaisite', company: 'JaiSite', role: 'Founder', period: '2022 - now', earlyStart: false },
  { i18nKey: 'rfmsh', company: 'РФМШ', role: 'Министр Цифрового Развития', period: 'Sep 2023 - May 2024', earlyStart: true },
  { i18nKey: 'myextra', company: 'Myextra', role: 'CTO', period: 'Apr 2023 - Dec 2023', earlyStart: true },
  { i18nKey: 'quantasoil', company: 'QuantaSoil', role: 'Co-Founder / CFO', period: 'Sep 2023 - Nov 2023', earlyStart: true },
]
