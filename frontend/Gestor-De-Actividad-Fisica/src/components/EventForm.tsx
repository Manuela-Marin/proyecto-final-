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
    const [loadingPlaces, setLoadingPlaces] = useState(false);

    const [formData, setFormData] = useState<SportEventCreate>({
        name: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        capacity: 20,
        placeId: 0
    });

    useEffect(() => {
        if (open) {
            setLoadingPlaces(true);
            fetchPlaces()
                .then(setPlaces)
                .catch(() => setPlaces([])) // Fallback si el endpoint falla
                .finally(() => setLoadingPlaces(false));

            if (initialData) {
                setFormData({
                    name: initialData.name,
                    description: initialData.description,
                    date: initialData.date,
                    capacity: initialData.capacity,
                    placeId: initialData.place?.id || 0
                });
            } else {
                setFormData({
                    name: '',
                    description: '',
                    date: new Date().toISOString().split('T')[0],
                    capacity: 20,
                    placeId: 0
                });
            }
        }
    }, [open, initialData]);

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
    );
}
