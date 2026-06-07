import {Box, Typography} from '@mui/material'

interface PageHeaderProps {
    title: string
    subtitle?: string
}

export default function PageHeader({ title, subtitle}: PageHeaderProps) {
    return (
        <Box sx={{mb: 4}}>
            <Typography variant="h4" component="h1" sx={{fontWeight: 700, color: 'text.primary'}}>
                {title}
            </Typography>
            {subtitle && (
                <Typography variant="body1" color="text.secondary" sx={{mt: 0.5}}>
                    {subtitle}
                </Typography>
            )}
        </Box>
    )
}