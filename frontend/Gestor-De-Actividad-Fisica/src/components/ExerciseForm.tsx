import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem,
    Grid,
    CircularProgress
} from '@mui/material';

import {
    type Exercise,
    type ExerciseCreate,
    type ExerciseType
} from '../types';

import { fetchExerciseTypes } from '../services/dataService';

interface ExerciseFormProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: ExerciseCreate) => void;
    initialData?: Exercise | null;
    title: string;
    submitting: boolean;
}

const DIFFICULTY_LEVELS = [
    { value: 1, label: 'Principiante' },
    { value: 2, label: 'Básico' },
    { value: 3, label: 'Intermedio' },
    { value: 4, label: 'Avanzado' },
    { value: 5, label: 'Experto' },
];

export default function ExerciseForm({
    open,
    onClose,
    onSubmit,
    initialData,
    title,
    submitting,
}: ExerciseFormProps) {
    const [types, setTypes] = useState<ExerciseType[]>([]);
    const [loadingTypes, setLoadingTypes] = useState(false);

    const [formData, setFormData] = useState<ExerciseCreate>({
        name: '',
        description: '',
        duration: 10,
        difficultyLevel: 1,
        urlVideo: '',
        exerciseTypeId: 0,
    });

    useEffect(() => {
        if (!open) return;

        const loadData = async () => {
            setLoadingTypes(true);

            try {
                const data = await fetchExerciseTypes();
                setTypes(data);

                if (initialData) {
                    setFormData({
                        name: initialData.name,
                        description: initialData.description,
                        duration: initialData.duration,
                        difficultyLevel: initialData.difficultyLevel,
                        urlVideo: initialData.urlVideo || '',
                        exerciseTypeId: initialData.exerciseType?.id || 0,
                    });
                } else {
                    setFormData({
                        name: '',
                        description: '',
                        duration: 10,
                        difficultyLevel: 1,
                        urlVideo: '',
                        exerciseTypeId: 0,
                    });
                }
            } finally {
                setLoadingTypes(false);
            }
        };

        loadData();
    }, [open, initialData]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === 'duration' ||
                name === 'difficultyLevel' ||
                name === 'exerciseTypeId'
                    ? Number(value)
                    : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
        >
            <form onSubmit={handleSubmit}>
                <DialogTitle>{title}</DialogTitle>

                <DialogContent dividers>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                name="name"
                                label="Nombre del Ejercicio"
                                fullWidth
                                required
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                name="description"
                                label="Descripción"
                                fullWidth
                                multiline
                                rows={3}
                                required
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid size={6}>
                            <TextField
                                name="duration"
                                label="Duración (minutos)"
                                type="number"
                                fullWidth
                                required
                                value={formData.duration}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid size={6}>
                            <TextField
                                name="difficultyLevel"
                                label="Dificultad"
                                select
                                fullWidth
                                required
                                value={formData.difficultyLevel}
                                onChange={handleChange}
                            >
                                {DIFFICULTY_LEVELS.map((opt) => (
                                    <MenuItem
                                        key={opt.value}
                                        value={opt.value}
                                    >
                                        {opt.label}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                name="exerciseTypeId"
                                label="Tipo de Ejercicio"
                                select
                                fullWidth
                                required
                                value={
                                    formData.exerciseTypeId || ''
                                }
                                onChange={handleChange}
                                disabled={loadingTypes}
                            >
                                {types.map((t) => (
                                    <MenuItem
                                        key={t.id}
                                        value={t.id}
                                    >
                                        {t.name}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                name="urlVideo"
                                label="URL del Video (Opcional)"
                                fullWidth
                                value={formData.urlVideo}
                                onChange={handleChange}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={onClose}
                        color="inherit"
                    >
                        Cancelar
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={submitting}
                    >
                        {submitting ? (
                            <CircularProgress size={24} />
                        ) : (
                            'Guardar'
                        )}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}