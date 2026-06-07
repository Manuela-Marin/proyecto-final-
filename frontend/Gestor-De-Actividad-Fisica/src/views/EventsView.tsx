import { useEffect, useState, useMemo } from 'react'
import {Container, Grid, TextField, InputAdornment, Box, Typography,} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../context/store'
import { fetchEventsThunk } from '../context/eventsSlice'
import EventCard from '../components/EventCard'
import PageHeader from '../components/PageHeader'
import DataStateWrapper from '../wrappers/DataStateWrapper'

export default function EventsView() {
    const dispatch = useDispatch<AppDispatch>()
    const { data: events, loading, error } = useSelector(
        (state: RootState) => state.events,
    )

    const [search, setSearch] = useState('')

    useEffect(() => {
        dispatch(fetchEventsThunk())
    }, [dispatch])

    const filtered = useMemo(() => {
        if (!events) return []
        return events.filter((ev) => {
            const name = ev.name?.toLowerCase() ?? ''
            const desc = ev.description?.toLowerCase() ?? ''
            const place = ev.place?.name?.toLowerCase() ?? ''
            const query = search.toLowerCase()
            return (
                name.includes(query) ||
                desc.includes(query) ||
                place.includes(query)
            )
        })
    }, [events, search])

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <PageHeader title="Eventos" subtitle="Consulta y participa en los próximos eventos del gimnasio"/>

            {/* Search */}
            <Box sx={{ mb: 4 }}>
                <TextField placeholder="Buscar evento o lugar..." value={search} onChange={(e) => setSearch(e.target.value)} size="small" sx={{ width: { xs: '100%', sm: 360 } }}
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
            </Box>

            <DataStateWrapper loading={loading} error={error} isEmpty={filtered.length === 0} emptyMessage="No hay eventos disponibles en este momento." onRetry={() => dispatch(fetchEventsThunk())}>
                <>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {filtered.length} evento{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
                    </Typography>
                    <Grid container spacing={3}>
                        {filtered.map((event) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4}} key={event.id}>
                                <EventCard event={event} />
                            </Grid>
                        ))}
                    </Grid>
                </>
            </DataStateWrapper>
        </Container>
    )
}