import { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Grid,
    Typography,
    IconButton,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    TextField,
    Divider,
    Box,
    Autocomplete
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch, type RootState } from '../context/store';
import {
    addExerciseToRoutineThunk,
    updateRoutineExerciseThunk,
    removeExerciseFromRoutineThunk
} from '../context/routinesSlice';
import { fetchExercisesThunk } from '../context/exercisesSlice';
import { type Routine, type WorkoutRoutine } from '../types';

interface RoutineExerciseManagerProps {
    open: boolean;
    onClose: () => void;
    routine: Routine;
}

export default function RoutineExerciseManager({ open, onClose, routine }: RoutineExerciseManagerProps) {
    const dispatch = useDispatch<AppDispatch>();
    const { data: allExercises } = useSelector((state: RootState) => state.exercises);

    const [selectedExerciseId, setSelectedExerciseId] = useState<number | null>(null);
    const [params, setParams] = useState({ repetitions: 10, sets: 3, timeGoal: 0 });
    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        if (open) {
            dispatch(fetchExercisesThunk());
        }
    }, [open, dispatch]);

    const handleAdd = () => {
        if (selectedExerciseId) {
            dispatch(addExerciseToRoutineThunk({
                routineId: routine.id,
                data: { exerciseId: selectedExerciseId, ...params }
            }));
            setSelectedExerciseId(null);
        }
    };

    const handleUpdate = (exerciseId: number) => {
        dispatch(updateRoutineExerciseThunk({
            routineId: routine.id,
            exerciseId,
            data: { exerciseId, ...params }
        }));
        setEditingId(null);
    };

    const handleRemove = (exerciseId: number) => {
        dispatch(removeExerciseFromRoutineThunk({ routineId: routine.id, exerciseId }));
    };

    const startEditing = (wr: WorkoutRoutine) => {
        setEditingId(wr.exercise.id);
        setParams({
            repetitions: wr.repetitions,
            sets: wr.sets,
            timeGoal: wr.timeGoal
        });
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle>Gestionar Ejercicios: {routine.name}</DialogTitle>
            <DialogContent dividers>
                {/* Agregar Nuevo */}
                <Box sx={{ mb: 4, p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>Agregar Ejercicio</Typography>
                    <Grid size={{ xs: 4, sm: 3 }}>
                        <Grid size={{ xs: 12, sm: 5 }}>
                            <Autocomplete
                                options={allExercises || []}
                                getOptionLabel={(option) => option.name}
                                onChange={(_, val) => setSelectedExerciseId(val?.id || null)}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Seleccionar Ejercicio"
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>

                        <Grid size={{ xs: 4, sm: 2 }}>
                            <TextField
                                label="Series"
                                type="number"
                                size="small"
                                value={params.sets}
                                onChange={(e) =>
                                    setParams({
                                        ...params,
                                        sets: Number(e.target.value),
                                    })
                                }
                            />
                        </Grid>

                        <Grid size={{ xs: 4, sm: 2 }}>
                            <TextField
                                label="Reps"
                                type="number"
                                size="small"
                                value={params.repetitions}
                                onChange={(e) =>
                                    setParams({
                                        ...params,
                                        repetitions: Number(e.target.value),
                                    })
                                }
                            />
                        </Grid>

                        <Grid size={{ xs: 4, sm: 3 }}>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={handleAdd}
                                disabled={!selectedExerciseId}
                                fullWidth
                            >
                                Agregar
                            </Button>
                        </Grid>
                    </Grid>
                </Box>

                <Typography variant="subtitle2" gutterBottom>Lista de Ejercicios ({routine.exercises?.length || 0})</Typography>
                <List>
                    {routine.exercises?.map((wr) => (
                        <React.Fragment key={wr.exercise.id}>
                            <ListItem>
                                <ListItemText
                                    primary={wr.exercise.name}
                                    secondary={
                                        editingId === wr.exercise.id ? (
                                            <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                                                <TextField label="Series" type="number" size="small" value={params.sets} onChange={(e) => setParams({ ...params, sets: Number(e.target.value) })} sx={{ width: 80 }} />
                                                <TextField label="Reps" type="number" size="small" value={params.repetitions} onChange={(e) => setParams({ ...params, repetitions: Number(e.target.value) })} sx={{ width: 80 }} />
                                            </Box>
                                        ) : (
                                            `${wr.sets} series x ${wr.repetitions} reps`
                                        )
                                    }
                                />
                                <ListItemSecondaryAction>
                                    {editingId === wr.exercise.id ? (
                                        <IconButton onClick={() => handleUpdate(wr.exercise.id)} color="success">
                                            <SaveIcon />
                                        </IconButton>
                                    ) : (
                                        <IconButton onClick={() => startEditing(wr)} color="primary">
                                            <EditIcon />
                                        </IconButton>
                                    )}
                                    <IconButton onClick={() => handleRemove(wr.exercise.id)} color="error">
                                        <DeleteIcon />
                                    </IconButton>
                                </ListItemSecondaryAction>
                            </ListItem>
                            <Divider />
                        </React.Fragment>
                    ))}
                </List>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cerrar</Button>
            </DialogActions>
        </Dialog>
    );
}

import React from 'react'; // Necesario para React.Fragment
