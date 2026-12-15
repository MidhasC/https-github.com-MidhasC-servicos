import { createContext, useContext, useState, type ReactNode } from 'react'

export interface ScreenHelpInfo {
  titulo: string
  paraQueServe: string
  comoUsar?: string[]
  dicaImportante?: string
}

interface ScreenHelpContextType {
  helpInfo: ScreenHelpInfo | null
  setHelpInfo: (info: ScreenHelpInfo | null) => void
  isHelpDrawerOpen: boolean
  setIsHelpDrawerOpen: (open: boolean) => void
  openHelp: (info?: ScreenHelpInfo) => void
}

const ScreenHelpContext = createContext<ScreenHelpContextType | undefined>(undefined)

export function ScreenHelpProvider({ children }: { children: ReactNode }) {
  const [helpInfo, setHelpInfo] = useState<ScreenHelpInfo | null>(null)
  const [isHelpDrawerOpen, setIsHelpDrawerOpen] = useState(false)

  const openHelp = (info?: ScreenHelpInfo) => {
    if (info) {
      setHelpInfo(info)
    }
    setIsHelpDrawerOpen(true)
  }

  return (
    <ScreenHelpContext.Provider
      value={{
        helpInfo,
        setHelpInfo,
        isHelpDrawerOpen,
        setIsHelpDrawerOpen,
        openHelp,
      }}
    >
      {children}
    </ScreenHelpContext.Provider>
  )
}

export function useScreenHelp() {
  const ctx = useContext(ScreenHelpContext)
  if (!ctx) {
    throw new Error('useScreenHelp must be used within a ScreenHelpProvider')
  }
  return ctx
}
