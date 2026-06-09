import { useEffect, useState, useMemo } from 'react'
import {
    Container, Grid, TextField, InputAdornment, Box, Typography, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../context/store'
import { fetchEventsThunk, createEventThunk, updateEventThunk, deleteEventThunk } from '../context/eventsSlice'
import EventCard from '../components/EventCard'
import PageHeader from '../components/PageHeader'
import DataStateWrapper from '../wrappers/DataStateWrapper'
import EventForm from '../components/EventForm'
import { type SportEvent, type SportEventCreate } from '../types'

export default function EventsView() {
    const dispatch = useDispatch<AppDispatch>()
    const { data: events, loading, error, submitting } = useSelector(
        (state: RootState) => state.events,
    )
    // El backend usa roles guardados en el token. El slice auth los tiene.
       const { role } = useSelector(
            (state: RootState) => state.auth
        )
    
        const isPrivileged =
            role === 'ADMIN' || role === 'COACH'

    const [search, setSearch] = useState('')
    
    // UI State
    const [formOpen, setFormOpen] = useState(false)
    const [editingEvent, setEditingEvent] = useState<SportEvent | null>(null)
    const [deleteId, setDeleteId] = useState<number | null>(null)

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

    const handleFormSubmit = async (data: SportEventCreate) => {
        if (editingEvent) {
            await dispatch(updateEventThunk({ id: editingEvent.id, event: data }))
        } else {
            await dispatch(createEventThunk(data))
        }
        setFormOpen(false)
        setEditingEvent(null)
    }

    const handleDelete = async () => {
        if (deleteId) {
            await dispatch(deleteEventThunk(deleteId))
            setDeleteId(null)
        }
    }

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <PageHeader title="Eventos" subtitle="Consulta y participa en los próximos eventos del gimnasio"/>
                {isPrivileged && (
                    <Button 
                        variant="contained" 
                        startIcon={<AddIcon />} 
                        onClick={() => {
                            setEditingEvent(null)
                            setFormOpen(true)
                        }}
                    >
                        Nuevo Evento
                    </Button>
                )}
            </Box>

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
                                <Box sx={{ position: 'relative' }}>
                                    <EventCard event={event} />
                                    {isPrivileged && (
                                        <Box sx={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 1, bgcolor: 'rgba(255,255,255,0.8)', borderRadius: 1 }}>
                                            <IconButton size="small" onClick={() => {
                                                setEditingEvent(event)
                                                setFormOpen(true)
                                            }}>
                                                <EditIcon fontSize="small" color="primary" />
                                            </IconButton>
                                            <IconButton size="small" onClick={() => setDeleteId(event.id)}>
                                                <DeleteIcon fontSize="small" color="error" />
                                            </IconButton>
                                        </Box>
                                    )}
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </>
            </DataStateWrapper>

            {/* Form Dialog */}
            <EventForm 
                key={editingEvent?.id ?? 'new'}
                open={formOpen}
                onClose={() => setFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingEvent}
                title={editingEvent ? 'Editar Evento' : 'Nuevo Evento'}
                submitting={submitting}
            />

            {/* Delete Confirmation */}
            <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
                <DialogTitle>Confirmar eliminación</DialogTitle>
                <DialogContent>
                    <Typography>¿Estás seguro de que deseas eliminar este evento? Esta acción no se puede deshacer.</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteId(null)}>Cancelar</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">Eliminar</Button>
                </DialogActions>
            </Dialog>
        </Container>
    )
}
