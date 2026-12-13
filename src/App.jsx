import Box from '@mui/material/Box'
import CssBaseline from '@mui/material/CssBaseline'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Activities from './components/Activities'
import Drawer from './components/Drawer'
import Header from './components/Header'
import MainContent from './components/MainContent'
import Papers from './components/Papers'
import Footer from './components/Footer'

// md (900px) 未満はスマホ・タブレット扱い
const MOBILE_QUERY = '(max-width:899.95px)'

function App() {
  const [mode, setMode] = useState(() => {
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches
    return prefersDarkMode ? 'dark' : 'light'
  })
  const isMobile = useMediaQuery(MOBILE_QUERY, { noSsr: true })
  const [desktopOpen, setDesktopOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'))
  }

  const toggleDrawer = () => {
    if (isMobile) {
      setMobileOpen((prev) => !prev)
    } else {
      setDesktopOpen((prev) => !prev)
    }
  }

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === 'light'
            ? {
                primary: {
                  main: '#616161',
                },
                background: {
                  default: '#f5f5f5',
                  paper: '#ffffff',
                },
              }
            : {
                primary: {
                  main: '#9e9e9e',
                },
                background: {
                  default: '#000000',
                  paper: '#1a1a1a',
                },
              }),
        },
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              // 長い URL や英単語で横スクロールが出ないようにする
              body: { overflowWrap: 'break-word' },
            },
          },
        },
      }),
    [mode]
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box sx={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
          <Drawer
            isMobile={isMobile}
            open={isMobile ? mobileOpen : desktopOpen}
            onClose={() => setMobileOpen(false)}
          />
          <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, minWidth: 0 }}>
            <Header mode={mode} toggleColorMode={toggleColorMode} toggleDrawer={toggleDrawer} />
            <Routes>
              <Route path="/" element={<Navigate to="/home/" replace />} />
              <Route path="/home" element={<MainContent />} />
              <Route path="/home/" element={<MainContent />} />
              <Route path="/activities" element={<Activities />} />
              <Route path="/biography" element={<Box sx={{ p: 4 }}>Biography Page</Box>} />
              <Route path="/papers" element={<Papers />} />
            </Routes>
            <Footer />
          </Box>
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
