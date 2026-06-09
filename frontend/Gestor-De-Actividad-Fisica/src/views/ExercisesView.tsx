import { useState, useMemo } from 'react'
import { Container, Grid, TextField, InputAdornment, Box, Chip, Stack, Button, IconButton, Typography, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { useSelector} from 'react-redux'
import type { RootState } from '../context/store'
import { useExercises, useCreateExercise, useUpdateExercise, useDeleteExercise } from '../hooks/useExercises'
import ExerciseCard from '../components/ExerciseCard'
import PageHeader from '../components/PageHeader'
import DataStateWrapper from '../wrappers/DataStateWrapper'
import ExerciseForm from '../components/ExerciseForm'
import { type Exercise, type ExerciseCreate } from '../types'

const DIFFICULTY_LABELS: Record<number, string> = {
    1: 'Principiante',
    2: 'Básico',
    3: 'Intermedio',
    4: 'Avanzado',
    5: 'Experto',
}

export default function ExercisesView() {
    const { data: exercises, isLoading, isError, error, refetch } = useExercises()
    const createMutation = useCreateExercise()
    const updateMutation = useUpdateExercise()
    const deleteMutation = useDeleteExercise()

    const submitting = createMutation.isPending || updateMutation.isPending
    const { role } = useSelector(
        (state: RootState) => state.auth
    )

    const isPrivileged =
        role === 'ADMIN' || role === 'COACH'

    const [search, setSearch] = useState('')
    const [selectedDifficulty, setSelectedDifficulty] = useState<number | null>(null)

    // UI State
    const [formOpen, setFormOpen] = useState(false)
    const [editingExercise, setEditingExercise] = useState<Exercise | null>(null)
    const [deleteId, setDeleteId] = useState<number | null>(null)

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

    const handleFormSubmit = async (data: ExerciseCreate) => {
        if (editingExercise) {
            await updateMutation.mutateAsync({ id: editingExercise.id, exercise: data })
        } else {
           await createMutation.mutateAsync(data)
        }
        setFormOpen(false)
        setEditingExercise(null)
    }

    const handleDelete = async () => {
        if (deleteId) {
            await deleteMutation.mutateAsync(deleteId)
            setDeleteId(null)
        }
    }

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <PageHeader title="Catálogo de Ejercicios" subtitle="Explora todos los ejercicios disponibles y filtra por dificultad" />
                {isPrivileged && (
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => {
                            setEditingExercise(null)
                            setFormOpen(true)
                        }}
                    >
                        Nuevo Ejercicio
                    </Button>
                )}
            </Box>

            {/* Filters */}
            <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
                <TextField placeholder="Buscar ejercicio..." value={search} onChange={(e) => setSearch(e.target.value)} size="small" sx={{ flexGrow: 1, maxWidth: { sm: 360 } }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" color="action" />
                                </InputAdornment>
                            ),
                        }
                    }} />
                <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
                    <Chip label="Todos" onClick={() => setSelectedDifficulty(null)} color={selectedDifficulty === null ? 'primary' : 'default'} variant={selectedDifficulty === null ? 'filled' : 'outlined'} />
                    {[1, 2, 3, 4, 5].map((d) => (
                        <Chip key={d} label={DIFFICULTY_LABELS[d]} onClick={() => setSelectedDifficulty(d === selectedDifficulty ? null : d)} color={selectedDifficulty === d ? 'primary' : 'default'} variant={selectedDifficulty === d ? 'filled' : 'outlined'} />
                    ))}
                </Stack>
            </Box>

            <DataStateWrapper loading={isLoading} error={isError ? (error?.message || 'Error al cargar ejercicios') : null} isEmpty={filtered.length === 0} emptyMessage="No se encontraron ejercicios con los filtros aplicados." onRetry={() => refetch()}>
                <Grid container spacing={3}>
                    {filtered.map((exercise) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={exercise.id}>
                            <Box sx={{ position: 'relative' }}>
                                <ExerciseCard exercise={exercise} />
                                {isPrivileged && (
                                    <Box sx={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 1, bgcolor: 'rgba(255,255,255,0.8)', borderRadius: 1 }}>
                                        <IconButton size="small" onClick={() => {
                                            setEditingExercise(exercise)
                                            setFormOpen(true)
                                        }}>
                                            <EditIcon fontSize="small" color="primary" />
                                        </IconButton>
                                        <IconButton size="small" onClick={() => setDeleteId(exercise.id)}>
                                            <DeleteIcon fontSize="small" color="error" />
                                        </IconButton>
                                    </Box>
                                )}
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </DataStateWrapper>

            {/* Form Dialog */}
            <ExerciseForm
                open={formOpen}
                onClose={() => setFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingExercise}
                title={editingExercise ? 'Editar Ejercicio' : 'Nuevo Ejercicio'}
                submitting={submitting}
            />

            {/* Delete Confirmation */}
            <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
                <DialogTitle>Confirmar eliminación</DialogTitle>
                <DialogContent>
                    <Typography>¿Estás seguro de que deseas eliminar este ejercicio? Esta acción no se puede deshacer.</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteId(null)}>Cancelar</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">Eliminar</Button>
                </DialogActions>
            </Dialog>
        </Container>
    )
}