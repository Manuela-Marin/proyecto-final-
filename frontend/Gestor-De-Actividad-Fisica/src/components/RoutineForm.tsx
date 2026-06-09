import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Grid,
    CircularProgress,
    FormControlLabel,
    Switch,
} from '@mui/material';

import { type Routine, type RoutineCreate } from '../types';

interface RoutineFormProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: RoutineCreate) => void;
    initialData?: Routine | null;
    title: string;
    submitting: boolean;
}

export default function RoutineForm({
    open,
    onClose,
    onSubmit,
    initialData,
    title,
    submitting,
}: RoutineFormProps) {

    const [formData, setFormData] = useState<RoutineCreate>({
        name: '',
        description: '',
        isPredefined: false,
    });

    useEffect(() => {
        if (!open) return;

        const loadForm = () => {
            if (initialData) {
                setFormData({
                    name: initialData.name,
                    description: initialData.description,
                    isPredefined: initialData.isPredefined,
                });
            } else {
                setFormData({
                    name: '',
                    description: '',
                    isPredefined: false,
                });
            }
        };

        loadForm();
    }, [open, initialData]);
    
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSwitchChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData((prev) => ({
            ...prev,
            isPredefined: e.target.checked,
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
                                label="Nombre de la Rutina"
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
                                rows={4}
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid size={12}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={formData.isPredefined}
                                        onChange={handleSwitchChange}
                                    />
                                }
                                label="Rutina predefinida"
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