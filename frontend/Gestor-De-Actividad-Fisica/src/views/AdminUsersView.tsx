import { useEffect, useState } from 'react'
import {
    Container, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    IconButton, Typography, Box, Chip, Button, Dialog, DialogTitle, DialogContent, DialogActions,
    FormGroup, FormControlLabel, Checkbox
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { useSelector, useDispatch } from 'react-redux'
import { type AppDispatch, type RootState } from '../context/store'
import { fetchUsersThunk, deleteUserThunk, updateUserRolesThunk } from '../context/usersSlice'
import PageHeader from '../components/PageHeader'
import DataStateWrapper from '../wrappers/DataStateWrapper'
import { type User } from '../types'

// Mapeo de roles para el formulario
const ALL_ROLES = [
    { id: 1, name: 'ADMIN' },
    { id: 2, name: 'USER' },
    { id: 3, name: 'COACH' }
]

export default function AdminUsersView() {
    const dispatch = useDispatch<AppDispatch>()
    const { data: users, loading, error } = useSelector((state: RootState) => state.users)
    
    const [editUser, setEditUser] = useState<User | null>(null)
    const [selectedRoles, setSelectedRoles] = useState<number[]>([])
    const [deleteId, setDeleteId] = useState<number | null>(null)

    useEffect(() => {
        dispatch(fetchUsersThunk())
    }, [dispatch])

    const handleEditOpen = (user: User) => {
        setEditUser(user)
        // Mapear nombres de roles a IDs (simplificado para la demo)
        const currentRoleIds = ALL_ROLES
            .filter(r => user.roles.includes(r.name))
            .map(r => r.id)
        setSelectedRoles(currentRoleIds)
    }

    const handleRoleChange = (roleId: number) => {
        setSelectedRoles(prev => 
            prev.includes(roleId) ? prev.filter(id => id !== roleId) : [...prev, roleId]
        )
    }

    const handleSaveRoles = async () => {
        if (editUser) {
            await dispatch(updateUserRolesThunk({ userId: editUser.id, roleIds: selectedRoles }))
            setEditUser(null)
        }
    }

    const handleDelete = async () => {
        if (deleteId) {
            await dispatch(deleteUserThunk(deleteId))
            setDeleteId(null)
        }
    }

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <PageHeader title="Gestión de Usuarios" subtitle="Administra los usuarios de la plataforma y sus niveles de acceso" />

            <DataStateWrapper loading={loading} error={error} isEmpty={users.length === 0} onRetry={() => dispatch(fetchUsersThunk())}>
                <TableContainer component={Paper} variant="outlined">
                    <Table>
                        <TableHead sx={{ bgcolor: 'action.hover' }}>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Nombre</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Roles</TableCell>
                                <TableCell align="right">Acciones</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>{user.id}</TableCell>
                                    <TableCell sx={{ fontWeight: 600 }}>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                                            {user.roles.map(role => (
                                                <Chip key={role} label={role} size="small" color={role === 'ADMIN' ? 'error' : role === 'COACH' ? 'primary' : 'default'} variant="outlined" />
                                            ))}
                                        </Box>
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton size="small" onClick={() => handleEditOpen(user)} color="primary">
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" onClick={() => setDeleteId(user.id)} color="error">
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </DataStateWrapper>

            {/* Role Edit Dialog */}
            <Dialog open={!!editUser} onClose={() => setEditUser(null)}>
                <DialogTitle>Gestionar Roles: {editUser?.name}</DialogTitle>
                <DialogContent dividers>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        Selecciona los roles que deseas asignar a este usuario:
                    </Typography>
                    <FormGroup>
                        {ALL_ROLES.map(role => (
                            <FormControlLabel
                                key={role.id}
                                control={
                                    <Checkbox 
                                        checked={selectedRoles.includes(role.id)} 
                                        onChange={() => handleRoleChange(role.id)} 
                                    />
                                }
                                label={role.name}
                            />
                        ))}
                    </FormGroup>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditUser(null)}>Cancelar</Button>
                    <Button variant="contained" onClick={handleSaveRoles}>Guardar Cambios</Button>
                </DialogActions>
            </Dialog>

            {/* Delete Dialog */}
            <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
                <DialogTitle>Confirmar eliminación</DialogTitle>
                <DialogContent>
                    <Typography>¿Estás seguro de que deseas eliminar a este usuario? Esta acción es irreversible y eliminará todos sus datos asociados.</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteId(null)}>Cancelar</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">Eliminar Usuario</Button>
                </DialogActions>
            </Dialog>
        </Container>
    )
}
