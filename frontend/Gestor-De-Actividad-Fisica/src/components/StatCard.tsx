import { Card, CardContent, Typography, Box } from "@mui/material"

interface StatCardProps {
    label: string
    value: string
    icon: React.ReactNode
}

export default function StatCard({ label, value, icon }: StatCardProps) {
    return (
        <Card variant="outlined" sx={{ height: '100%'}}>
            <CardContent sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: 2, bgcolor: 'primary.main', color: 'primary.contrastText',}}>
                    {icon}
                </Box>
                <Box>
                    <Typography variant="h5" sx={{fontWeight: 700, lineHeight: 1.1}}>
                        {value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {label}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    )
}