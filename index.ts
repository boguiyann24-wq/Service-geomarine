export interface NavItem {
  label: string
  href: string
}

export interface ExpertiseDomain {
  id: string
  title: string
  description: string
  items: string[]
  icon: string
}

export interface VisionStep {
  number: number
  title: string
  description: string
  color: string
}
