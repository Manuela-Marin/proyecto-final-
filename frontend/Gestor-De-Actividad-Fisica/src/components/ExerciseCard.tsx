import {Card, CardContent, CardActions, Typography, Chip, Box, Button, Rating} from "@mui/material"
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutlined'
import type {Exercise} from "../types";

interface ExerciseCardProps {
    exercise: Exercise
}

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
    return (
        <Card variant="outlined" sx={{height: '100%', display: 'flex', flexDirection: 'column'}}>
            <CardContent sx={{flexGrow: 1}}>
                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1, gap: 1}}>
                    <Typography variant="h6" component="h3" sx={{fontWeight: 700}}>
                        {exercise.name}
                    </Typography>
                    {exercise.exerciseType && (
                        <Chip label={exercise.exerciseType ? exercise.exerciseType.name : 'Sin tipo'} color="primary" size="small"/>
                    )}
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{mb: 2 }}>
                    {exercise.description}
                </Typography>
                <Box sx={{display: 'flex', alignItems:'center', gap: 0.5, mb: 1, color: "text.secondary"}}>
                    <AccessTimeIcon fontSize="small"/>
                    <Typography variant="body2">{exercise.duration} minutos</Typography>
                </Box>
                <Box sx={{display: 'flex', alignItems:'center', gap: 1}}>
                    <Typography variant="body2" color="text.secondary">
                        Dificultad:
                    </Typography>
                    <Rating value={exercise.difficultyLevel} max={5} readOnly size="small"/>
                </Box>
            </CardContent>
            <CardActions>
                {exercise.urlVideo && (
                    <Button size="small" startIcon={<PlayCircleOutlineIcon/>} href={exercise.urlVideo} target="_blank" rel="noopener noreferrer">
                        Ver video
                    </Button>
                )}
            </CardActions>
        </Card>
    )
}