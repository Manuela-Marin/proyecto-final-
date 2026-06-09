import { useEffect, useState } from 'react';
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
import { type SportEvent, type SportEventCreate, type Place } from '../types';
import { fetchPlaces } from '../services/dataService';

interface EventFormProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: SportEventCreate) => void;
    initialData?: SportEvent | null;
    title: string;
    submitting: boolean;
}

export default function EventForm({ open, onClose, onSubmit, initialData, title, submitting }: EventFormProps) {
    const [places, setPlaces] = useState<Place[]>([]);
    const [loadingPlaces] = useState(false);

    useEffect(() => {
        const loadPlaces = async () => {
            try {
                const data = await fetchPlaces();
                setPlaces(data);
            } catch {
                setPlaces([]);
            }
        };

        loadPlaces();
    }, []);

    const getInitialFormData = (
        data?: SportEvent | null
    ): SportEventCreate => ({
        name: data?.name ?? '',
        description: data?.description ?? '',
        date: data?.date ?? new Date().toISOString().split('T')[0],
        capacity: data?.capacity ?? 20,
        placeId: data?.place?.id ?? 0
    });
    
    const [formData, setFormData] = useState<SportEventCreate>(
        getInitialFormData(initialData)
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'capacity' || name === 'placeId' ? Number(value) : value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <form onSubmit={handleSubmit}>
                <DialogTitle>{title}</DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField
                                name="name"
                                label="Nombre del Evento"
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
                                name="date"
                                label="Fecha"
                                type="date"
                                fullWidth
                                required
                                value={formData.date}
                                onChange={handleChange}
                                slotProps={{
                                    inputLabel: { shrink: true }
                                }}
                            />
                        </Grid>

                        <Grid size={6}>
                            <TextField
                                name="capacity"
                                label="Capacidad"
                                type="number"
                                fullWidth
                                required
                                value={formData.capacity}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                name="placeId"
                                label="Lugar"
                                select
                                fullWidth
                                required
                                value={formData.placeId || ''}
                                onChange={handleChange}
                                disabled={loadingPlaces}
                            >
                                <MenuItem value={0}>
                                    <em>Selecciona un lugar</em>
                                </MenuItem>

                                {places.map((p) => (
                                    <MenuItem key={p.id} value={p.id}>
                                        {p.name} ({p.address})
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose} color="inherit">
                        Cancelar
                    </Button>
                    <Button type="submit" variant="contained" disabled={submitting}>
                        {submitting ? (<CircularProgress size={24} />) : 'Guardar'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}
