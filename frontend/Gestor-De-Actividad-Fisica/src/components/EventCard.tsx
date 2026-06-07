import {Card, CardContent, Typography, Box,} from '@mui/material'
import EventIcon from '@mui/icons-material/Event'
import PlaceIcon from '@mui/icons-material/Place'
import GroupIcon from '@mui/icons-material/Group'
import type { SportEvent } from '../types'

interface EventCardProps {
    event: SportEvent
}

export default function EventCard({ event }: EventCardProps) {
    return (
        <Card variant="outlined" sx={{height: '100%'}}>
            <CardContent>
                <Typography variant="h6" component="h3" sx={{fontWeight: 700, mb: 1}}>
                    {event.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {event.description}
                </Typography>
                <Box sx={{display: 'flex', flexDirection: 'column', gap: 0.75, color: 'text.secondary'}}>
                    <Box sx={{display: 'flex', alignItems: 'center', gap: 0.5}}>
                        <EventIcon fontSize="small"/>
                        <Typography variant="body2">{event.date}</Typography>
                    </Box>
                    <Box sx={{display: 'flex', alignItems: 'center', gap: 0.5}}>
                        <PlaceIcon fontSize="small"/>
                        <Typography variant="body2">{event.place ? event.place.name: 'Sin lugar'}</Typography>
                    </Box>
                    <Box sx={{display: 'flex', alignItems: 'center', gap: 0.5}}>
                        <GroupIcon fontSize="small"/>
                        <Typography variant="body2">Cupo: {event.capacity} personas</Typography>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    )
}