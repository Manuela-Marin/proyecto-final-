import { useState } from 'react'
import { Navigate, Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom'
import { Alert, Box, Button, Container, Link, Paper, Stack, TextField } from '@mui/material'
import { useSelector } from 'react-redux'
import type { RootState } from '../context/store'
import { authService } from '../services/authService'
import PageHeader from '../components/PageHeader'
import './AuthPages.css'

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const registered = searchParams.get('registered') === '1'

  if (isAuthenticated) {
    return <Navigate to="/app" replace />
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setLoading(true)

    try {
      await authService.login(email, password)
      navigate('/app')
    } catch {
      setError('Credenciales inválidas o el usuario no existe. Por favor intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="sm" className="auth-page__container">
      <Box className="auth-page">
        <Paper variant="outlined" className="auth-page__card">
          <Stack spacing={2.5}>
            <PageHeader
              eyebrow="FitApp"
              title="Accede a tu panel"
              subtitle="Ingresa con tus credenciales para ver rutinas, progreso y eventos."
            />

            {registered && (
              <Alert severity="success">
                Tu cuenta fue creada correctamente. Ahora puedes iniciar sesión.
              </Alert>
            )}

            {error && <Alert severity="error">{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <TextField
                  label="Correo electrónico"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  fullWidth
                />

                <TextField
                  label="Contraseña"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  fullWidth
                />

                <Button type="submit" size="large" disabled={loading}>
                  {loading ? 'Validando...' : 'Iniciar sesión'}
                </Button>
              </Stack>
            </Box>

            <Stack direction="row" spacing={1}>
              <span>¿Todavía no tienes cuenta?</span>
              <Link component={RouterLink} to="/register" underline="hover">
                Regístrate aquí
              </Link>
            </Stack>
          </Stack>
        </Paper>
      </Box>
    </Container>
  )
}