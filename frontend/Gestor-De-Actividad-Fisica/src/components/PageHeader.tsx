import { Box, Stack, Typography } from '@mui/material'

interface PageHeaderProps {
    eyebrow?: string
    title: string
    subtitle?: string
    component?: 'h1' | 'h2' | 'h3' | 'h4'
}

export default function PageHeader({ eyebrow, title, subtitle, component = 'h1' }: PageHeaderProps) {
    return (
        <Box sx={{ mb: 4 }}>
            <Stack spacing={0.5}>
                {eyebrow && (
                    <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                        {eyebrow}
                    </Typography>
                )}
                <Typography variant="h4" component={component} sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {title}
                </Typography>
                {subtitle && (
                    <Typography variant="body1" color="text.secondary">
                        {subtitle}
                    </Typography>
                )}
            </Stack>
        </Box>
    )
}