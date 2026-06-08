import { useMemo, useState } from 'react'
import { Navigate, Link as RouterLink, useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Container,
  Link,
  Paper,
  Stack,
  TextField
} from '@mui/material'
import { useSelector } from 'react-redux'
import type { RootState } from '../context/store'
import { authService } from '../services/authService'
import PageHeader from '../components/PageHeader'
import type { AxiosError } from 'axios'
import './AuthPages.css'

type RegisterErrors = Partial<
  Record<'name' | 'email' | 'password' | 'confirmPassword', string>
>

export default function Register() {
  const navigate = useNavigate()
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  )

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const errors = useMemo<RegisterErrors>(() => {
    const currentErrors: RegisterErrors = {}

    if (!name.trim()) currentErrors.name = 'Ingresa tu nombre completo.'
    if (!email.trim()) currentErrors.email = 'Ingresa un correo electrónico.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      currentErrors.email = 'Ingresa un correo válido.'
    if (password.length < 8)
      currentErrors.password = 'La contraseña debe tener al menos 8 caracteres.'
    if (confirmPassword !== password)
      currentErrors.confirmPassword = 'Las contraseñas no coinciden.'

    return currentErrors
  }, [confirmPassword, email, name, password])

  if (isAuthenticated) {
    return <Navigate to="/app" replace />
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)

    if (Object.keys(errors).length > 0) {
      setError('Revisa los campos marcados antes de continuar.')
      return
    }

    setError(null)
    setLoading(true)

    try {
      await authService.register({ name, email, password })
      navigate('/login', { replace: true })
    } catch (err: unknown) {
      const error = err as AxiosError<{ error?: string }>

      const apiError =
        error.response?.data?.error ||
        'No fue posible completar el registro. Intenta de nuevo.'

      setError(apiError)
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
              title="Crea tu cuenta"
              subtitle="Completa los datos básicos para registrarte en la plataforma."
            />

            {error && <Alert severity="error">{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={2}>
                <TextField
                  label="Nombre completo"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  error={submitted && Boolean(errors.name)}
                  helperText={submitted ? errors.name : ' '}
                  fullWidth
                />

                <TextField
                  label="Correo electrónico"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  error={submitted && Boolean(errors.email)}
                  helperText={submitted ? errors.email : ' '}
                  fullWidth
                />

                <TextField
                  label="Contraseña"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  error={submitted && Boolean(errors.password)}
                  helperText={submitted ? errors.password : ' '}
                  fullWidth
                />

                <TextField
                  label="Confirmar contraseña"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  error={submitted && Boolean(errors.confirmPassword)}
                  helperText={submitted ? errors.confirmPassword : ' '}
                  fullWidth
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                >
                  {loading ? 'Registrando...' : 'Crear cuenta'}
                </Button>
              </Stack>
            </Box>

            <Stack direction="row" spacing={1}>
              <span>¿Ya tienes una cuenta?</span>
              <Link component={RouterLink} to="/login" underline="hover">
                Inicia sesión
              </Link>
            </Stack>
          </Stack>
        </Paper>
      </Box>
    </Container>
  )
}