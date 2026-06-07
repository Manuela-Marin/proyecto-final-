import {Card, CardContent, Typography, Chip, Box,} from '@mui/material'
import CalendarTodayIcon from "@mui/icons-material/CalendarToday"
import type {Routine} from '../types'

interface RoutineCardProps {
    routine: Routine
}

export default function RoutineCard({routine}: RoutineCardProps) {
    const formattedDate = (() => {
        try {
            return new Date(routine.creationDate).toLocaleDateString('es-CO', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            })
        } catch {
            return routine.creationDate
        }
    })()

    return (
        <Card variant="outlined" sx={{height: '100%'}}>
            <CardContent>
                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1, gap: 1}}>
                    <Typography variant="h6" component="h3" sx={{fontWeight: 700}}>
                        {routine.name}
                    </Typography>
                    <Chip label={routine.isPredefined ? 'Predefinida' : 'Personalizada'} color={routine.isPredefined ? 'default' : 'secondary'} size="small" sx={{fontWeight: 600}}/>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{mb: 2}}>
                    {routine.description}
                </Typography>
                <Box sx={{display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary'}}>
                    <CalendarTodayIcon fontSize="small"/>
                    <Typography variant="caption" color="text.secondary">
                        Creada: {formattedDate}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    )
}