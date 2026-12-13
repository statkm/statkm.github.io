import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import MenuIcon from '@mui/icons-material/Menu'
import AppBar from '@mui/material/AppBar'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'
import { useLocation } from 'react-router-dom'

function Header({ mode, toggleColorMode, toggleDrawer }) {
  const theme = useTheme()
  const location = useLocation()

  const getTitle = () => {
    switch (location.pathname) {
      case '/activities':
        return 'Kotaro MIZUMA - Activities -'
      case '/papers':
        return 'Kotaro MIZUMA - Papers -'
      default:
        return 'Kotaro MIZUMA'
    }
  }

  return (
    <AppBar
      position="static"
      elevation={1}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 1, sm: 2 } }}>
        <Toolbar disableGutters>
          <IconButton
            color="inherit"
            onClick={toggleDrawer}
            edge="start"
            sx={{ mr: { xs: 1, sm: 2 } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h5"
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: 600,
              py: 1,
              fontSize: { xs: '1.05rem', sm: '1.5rem' },
              lineHeight: 1.3,
            }}
          >
            {getTitle()}
          </Typography>
          <IconButton onClick={toggleColorMode} color="inherit">
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Header
