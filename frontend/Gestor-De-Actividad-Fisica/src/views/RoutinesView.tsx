import { useEffect, useState, useMemo } from 'react'
import {Container, Grid, TextField, InputAdornment, Box, ToggleButton, ToggleButtonGroup, Typography,} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../context/store'
import { fetchRoutinesThunk } from '../context/routinesSlice'
import RoutineCard from '../components/RoutineCard'
import PageHeader from '../components/PageHeader'
import DataStateWrapper from '../wrappers/DataStateWrapper'

type Filter = 'all' | 'predefined' | 'custom'

export default function RoutinesView() {
    const dispatch = useDispatch<AppDispatch>()
    const { data: routines, loading, error } = useSelector(
        (state: RootState) => state.routines,
    )

    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState<Filter>('all')

    useEffect(() => {
        dispatch(fetchRoutinesThunk())
    }, [dispatch])

    const filtered = useMemo(() => {
        if (!routines) return []
        return routines.filter((r) => {
            const matchesSearch =
                r.name.toLowerCase().includes(search.toLowerCase()) ||
                r.description.toLowerCase().includes(search.toLowerCase())
            const matchesFilter =
                filter === 'all' ||
                (filter === 'predefined' && r.isPredefined) ||
                (filter === 'custom' && !r.isPredefined)
            return matchesSearch && matchesFilter
        })
    }, [routines, search, filter])

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <PageHeader title="Mis Rutinas" subtitle="Organiza y gestiona tus rutinas de entrenamiento"/>

            {/* Filters */}
            <Box sx={{mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: { sm: 'center' },}}>
                <TextField placeholder="Buscar rutina..." value={search} onChange={(e) => setSearch(e.target.value)} size="small" sx={{ flexGrow: 1, maxWidth: { sm: 320 } }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" color="action"/>
                                </InputAdornment>
                            ),
                        }
                    }}
                />
                <ToggleButtonGroup value={filter} exclusive onChange={(_, val) => { if (val) setFilter(val as Filter) }} size="small">
                    <ToggleButton value="all">Todas</ToggleButton>
                    <ToggleButton value="predefined">Predefinidas</ToggleButton>
                    <ToggleButton value="custom">Personalizadas</ToggleButton>
                </ToggleButtonGroup>
            </Box>

            <DataStateWrapper loading={loading} error={error} isEmpty={filtered.length === 0} emptyMessage="No se encontraron rutinas con los filtros seleccionados." onRetry={() => dispatch(fetchRoutinesThunk())}>
                <>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {filtered.length} rutina{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
                    </Typography>
                    <Grid container spacing={3}>
                        {filtered.map((routine) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4}} key={routine.id}>
                                <RoutineCard routine={routine} />
                            </Grid>
                        ))}
                    </Grid>
                </>
            </DataStateWrapper>
        </Container>
    )
}