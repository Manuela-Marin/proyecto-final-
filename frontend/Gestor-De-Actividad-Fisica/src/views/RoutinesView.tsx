import { useEffect, useState, useMemo } from 'react'
import {Container, Grid, TextField, InputAdornment, Box, ToggleButton, ToggleButtonGroup, Typography, IconButton, Button, Dialog, DialogTitle, DialogContent, DialogActions} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import SettingsIcon from '@mui/icons-material/Settings'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../context/store'
import { createRoutineThunk, deleteRoutineThunk, fetchRoutinesThunk, updateRoutineThunk } from '../context/routinesSlice'
import RoutineCard from '../components/RoutineCard'
import PageHeader from '../components/PageHeader'
import DataStateWrapper from '../wrappers/DataStateWrapper'
import RoutineExerciseManager from '../components/RoutineExerciseManager'
import { type Routine, type RoutineCreate } from '../types'
import RoutineForm from '../components/RoutineForm'
import RoutineDetailDialog from '../components/RoutineDetailDialog'

type Filter = 'all' | 'predefined' | 'custom'

export default function RoutinesView() {
    const dispatch = useDispatch<AppDispatch>()
    const { data: routines, loading, error, submitting } = useSelector(
        (state: RootState) => state.routines,
    )

    const { role } = useSelector(
            (state: RootState) => state.auth
    )

    const isPrivileged =
    role === 'ADMIN' || role === 'COACH'

    const [formOpen, setFormOpen] = useState(false)
    const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null)
    const [deleteId, setDeleteId] = useState<number | null>(null)
    const [detailOpen, setDetailOpen] = useState(false)
    const [selectedRoutineDetail, setSelectedRoutineDetail] = useState<Routine | null>(null)


    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState<Filter>('all')

    // UI State para gestión de ejercicios
    const [selectedRoutine, setSelectedRoutine] = useState<Routine | null>(null)
    const [managerOpen, setManagerOpen] = useState(false)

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

    const handleFormSubmit = async (data: RoutineCreate) => {
        if (editingRoutine) {
            await dispatch(updateRoutineThunk({id: editingRoutine.id,routine: data,}))
        } else {
            await dispatch(createRoutineThunk(data))
        }

        setFormOpen(false)
        setEditingRoutine(null)
    }

    const handleDelete = async () => {
        if (deleteId) {
            await dispatch(deleteRoutineThunk(deleteId))
            setDeleteId(null)
        }
    }

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <PageHeader title="Mis Rutinas" subtitle="Organiza y gestiona tus rutinas de entrenamiento"/>
                {isPrivileged && (
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => {
                            setEditingRoutine(null)
                            setFormOpen(true)
                        }}
                    >
                        Nueva Rutina
                    </Button>
                )}
            </Box>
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
                                <Box sx={{ position: 'relative' }}>
                                    <Box sx={{ position: 'pointer'}} onClick={() => {
                                        setSelectedRoutineDetail(routine)
                                        setDetailOpen(true)
                                    }} >
                                        <RoutineCard routine={routine} />
                                    </Box>
                                    {isPrivileged && (
                                        <Box sx={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 1, bgcolor: 'rgba(255,255,255,0.8)', borderRadius: 1 }}>
                                            <IconButton size="small"  onClick={() => {
                                                    setEditingRoutine(routine)
                                                    setFormOpen(true)
                                                }}
                                            >
                                                <EditIcon fontSize="small" color="primary" />
                                            </IconButton>
                                            <IconButton size="small" onClick={() => setDeleteId(routine.id)}>
                                                <DeleteIcon fontSize="small" color="error" />
                                            </IconButton>
                                            <IconButton size="small" onClick={() => {
                                                setSelectedRoutine(routine)
                                                setManagerOpen(true)
                                            }}>
                                                <SettingsIcon fontSize="small" color="primary" />
                                            </IconButton>
                                        </Box>
                                    )}
                                    
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </>
            </DataStateWrapper>

            {/* Manager Dialog */}
            {selectedRoutine && (
                <RoutineExerciseManager 
                    open={managerOpen}
                    onClose={() => setManagerOpen(false)}
                    routine={selectedRoutine}
                />
            )}

            {/* Form Dialog */}
            <RoutineForm
                open={formOpen}
                onClose={() => setFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingRoutine}
                title={
                    editingRoutine
                        ? 'Editar Rutina'
                        : 'Nueva Rutina'
                }
                submitting={submitting}
            />

            <RoutineDetailDialog
                open={detailOpen}
                onClose={() => setDetailOpen(false)}
                routine={selectedRoutineDetail}
            />

            {/* Delete Confirmation */}
            <Dialog
                open={!!deleteId}
                onClose={() => setDeleteId(null)}
            >
                <DialogTitle>
                    Confirmar eliminación
                </DialogTitle>

                <DialogContent>
                    <Typography>
                        ¿Estás seguro de que deseas eliminar
                        esta rutina? Esta acción no se puede
                        deshacer.
                    </Typography>
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() => setDeleteId(null)}
                    >
                        Cancelar
                    </Button>

                    <Button
                        onClick={handleDelete}
                        color="error"
                        variant="contained"
                    >
                        Eliminar
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    )
}