import { createContext, useContext } from 'react'

export type Theme = 'dark' | 'light'

export interface Colors {
  bg: string; sidebar: string; card: string; cardH: string
  bdr: string; bdr2: string
  acc: string; accD: string; accG: string
  pur: string; purD: string
  blu: string; bluD: string
  org: string; orgD: string
  red: string; redD: string
  wa: string
  txt: string; txt2: string; txt3: string
  shadow: string; shadowMd: string
  inputBg: string; navHover: string
}

export const darkColors: Colors = {
  bg: '#060a14',       sidebar: '#0a0f1d',    card: '#0f1629',    cardH: '#161d33',
  bdr: '#1a2240',      bdr2: '#243052',
  acc: '#00e5a0',      accD: 'rgba(0,229,160,0.10)',   accG: 'rgba(0,229,160,0.20)',
  pur: '#a78bfa',      purD: 'rgba(167,139,250,0.10)',
  blu: '#60a5fa',      bluD: 'rgba(96,165,250,0.10)',
  org: '#fbbf24',      orgD: 'rgba(251,191,36,0.10)',
  red: '#f87171',      redD: 'rgba(248,113,113,0.10)',
  wa: '#25D366',
  txt: '#e8ecf4',      txt2: '#8896b3',       txt3: '#556380',
  shadow: 'none',      shadowMd: 'none',
  inputBg: '#0f1629',  navHover: 'rgba(255,255,255,0.04)',
}

export const lightColors: Colors = {
  bg: '#f2f5fb',       sidebar: '#ffffff',    card: '#ffffff',    cardH: '#f8fafd',
  bdr: '#e4eaf4',      bdr2: '#ccd5e8',
  acc: '#00a87a',      accD: 'rgba(0,168,122,0.10)',   accG: 'rgba(0,168,122,0.18)',
  pur: '#6d28d9',      purD: 'rgba(109,40,217,0.10)',
  blu: '#1d64d8',      bluD: 'rgba(29,100,216,0.10)',
  org: '#b45309',      orgD: 'rgba(180,83,9,0.10)',
  red: '#dc2626',      redD: 'rgba(220,38,38,0.10)',
  wa: '#007a5a',
  txt: '#0d1b2e',      txt2: '#3d5272',       txt3: '#8099b8',
  shadow: '0 1px 3px rgba(13,27,46,0.08), 0 1px 2px rgba(13,27,46,0.04)',
  shadowMd: '0 4px 12px rgba(13,27,46,0.08), 0 2px 6px rgba(13,27,46,0.05)',
  inputBg: '#f4f7fc',  navHover: 'rgba(13,27,46,0.04)',
}

export const ThemeContext = createContext<{ theme: Theme; colors: Colors; toggle: () => void }>({
  theme: 'dark', colors: darkColors, toggle: () => {},
})

export function useColors(): Colors {
  return useContext(ThemeContext).colors
}

export function useTheme() {
  return useContext(ThemeContext)
}
