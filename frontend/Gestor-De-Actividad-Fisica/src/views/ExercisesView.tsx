import { useState, useMemo, useEffect } from 'react'
import {Container, Grid, TextField, InputAdornment, Box, Chip, Stack,} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../context/store'
import { fetchExercisesThunk } from '../context/exercisesSlice'
import ExerciseCard from '../components/ExerciseCard'
import PageHeader from '../components/PageHeader'
import DataStateWrapper from '../wrappers/DataStateWrapper'

const DIFFICULTY_LABELS: Record<number, string> = {
    1: 'Principiante',
    2: 'Básico',
    3: 'Intermedio',
    4: 'Avanzado',
    5: 'Experto',
}

export default function ExercisesView() {
    const dispatch = useDispatch<AppDispatch>()
    const { data: exercises, loading, error } = useSelector(
        (state: RootState) => state.exercises,
    )

    const [search, setSearch] = useState('')
    const [selectedDifficulty, setSelectedDifficulty] = useState<number | null>(null)

    useEffect(() => {
        dispatch(fetchExercisesThunk())
    }, [dispatch])

    const filtered = useMemo(() => {
        if (!exercises) return []
        return exercises.filter((ex) => {
            const matchesSearch =
                ex.name.toLowerCase().includes(search.toLowerCase()) ||
                ex.description.toLowerCase().includes(search.toLowerCase())
            const matchesDifficulty =
                selectedDifficulty === null || ex.difficultyLevel === selectedDifficulty
            return matchesSearch && matchesDifficulty
        })
    }, [exercises, search, selectedDifficulty])

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <PageHeader title="Catálogo de Ejercicios" subtitle="Explora todos los ejercicios disponibles y filtra por dificultad"/>

            {/* Filters */}
            <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
                <TextField placeholder="Buscar ejercicio..." value={search} onChange={(e) => setSearch(e.target.value)} size="small" sx={{ flexGrow: 1, maxWidth: { sm: 360 } }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" color="action"/>
                                </InputAdornment>
                            ),
                        }
                    }}/>
                <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap: "wrap"}}>
                    <Chip label="Todos" onClick={() => setSelectedDifficulty(null)} color={selectedDifficulty === null ? 'primary' : 'default'} variant={selectedDifficulty === null ? 'filled' : 'outlined'}/>
                    {[1, 2, 3, 4, 5].map((d) => (
                        <Chip key={d} label={DIFFICULTY_LABELS[d]} onClick={() => setSelectedDifficulty(d === selectedDifficulty ? null : d)} color={selectedDifficulty === d ? 'primary' : 'default'} variant={selectedDifficulty === d ? 'filled' : 'outlined'}/>
                    ))}
                </Stack>
            </Box>

            <DataStateWrapper loading={loading} error={error} isEmpty={filtered.length === 0} emptyMessage="No se encontraron ejercicios con los filtros aplicados." onRetry={() => dispatch(fetchExercisesThunk())}>
                <Grid container spacing={3}>
                    {filtered.map((exercise) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={exercise.id}>
                            <ExerciseCard exercise={exercise} />
                        </Grid>
                    ))}
                </Grid>
            </DataStateWrapper>
        </Container>
    )
}