import {Box, CircularProgress, Typography, Button} from '@mui/material'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined'
import InboxIcon from '@mui/icons-material/Inbox'
import type {ReactNode} from 'react'

interface DataStateWrapperProps {
    loading: boolean
    error: string | null
    isEmpty?: boolean
    emptyMessage?: string
    onRetry?: () => void
    children: ReactNode
}

export default function DataStateWrapper({
    loading,
    error,
    isEmpty = false,
    emptyMessage = 'No hay datos disponibles.',
    onRetry,
    children,
}: DataStateWrapperProps) {
    if (loading) {
        return (
            <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 10, gap: 2,}}>
                <CircularProgress size={48} thickness={4}/>
                <Typography variant="body2" color="text.secondary">
                    Cargando...
                </Typography>
            </Box>
        )
    }
    if (error) {
        return (
            <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 10, gap: 2,}}>
                <ErrorOutlineIcon sx={{fontSize: 56, color: 'error.main'}}/>
                <Typography variant="h6" color="error.main" sx={{fontWeight: 600}}>
                    Ocurrio un error
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{textAlign: "center"}}>
                    {error}
                </Typography>
                {onRetry && (
                    <Button variant="outlined" color="primary" onClick={onRetry} sx={{mt: 1}}>
                        Reintentar
                    </Button>
                )}
            </Box>
        )
    }
    if (isEmpty) {
        return (
            <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 10, gap: 2,}}>
                <InboxIcon sx={{fontSize: 56, color: 'text.disabled'}}/>
                <Typography variant="body1" color="text.secondary">
                    {emptyMessage}
                </Typography>
            </Box>
        )
    }
    return <>{children}</>

}