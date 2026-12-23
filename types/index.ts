export interface BaseProps {
  children?: React.ReactNode
  className?: string
}

export interface SectionProps extends BaseProps {
  id?: string
  background?: 'primary' | 'secondary' | 'dark'
  padding?: 'normal' | 'small' | 'none'
}

export interface ContainerProps extends BaseProps {
  size?: 'normal' | 'narrow' | 'full'
}
