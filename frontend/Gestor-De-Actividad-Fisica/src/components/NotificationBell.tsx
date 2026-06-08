import { useState, useEffect } from 'react';
import {
    IconButton,
    Badge,
    Menu,
    List,
    ListItem,
    ListItemText,
    Typography,
    Box,
    Divider,
    Button
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { useSelector, useDispatch } from 'react-redux';
import { type AppDispatch,type RootState } from '../context/store';
import { fetchNotificationsThunk, markAsReadThunk, markAllAsReadThunk } from '../context/notificationsSlice';
import './NotificationBell.css';

export default function NotificationBell() {
    const dispatch = useDispatch<AppDispatch>();
    const { data: notifications } = useSelector((state: RootState) => state.notifications);
    const unreadCount = notifications.filter(n => !n.isRead).length;

    const [anchorEl, setAnchorAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    useEffect(() => {
        dispatch(fetchNotificationsThunk());
        // Polling cada 30 segundos
        const interval = setInterval(() => {
            dispatch(fetchNotificationsThunk());
        }, 30000);
        return () => clearInterval(interval);
    }, [dispatch]);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorAnchorEl(null);
    };

    const handleMarkAsRead = (id: number) => {
        dispatch(markAsReadThunk(id));
    };

    const handleMarkAllAsRead = () => {
        dispatch(markAllAsReadThunk());
        handleClose();
    };

    return (
        <>
            <IconButton color="inherit" onClick={handleClick}>
                <Badge badgeContent={unreadCount} color="error">
                    <NotificationsIcon />
                </Badge>
            </IconButton>
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                slotProps={{
                    paper: {
                        sx: { width: 320, maxHeight: 400 }
                    }
                }}
            >
                <Box className="notification-header">
                    <Typography variant="subtitle1" className="notification-title">
                        Notificaciones
                    </Typography>
                    {unreadCount > 0 && (
                        <Button size="small" onClick={handleMarkAllAsRead}>
                            Leer todo
                        </Button>
                    )}
                </Box>
                <Divider />
                <List className="notification-list">
                    {notifications.length === 0 ? (
                        <ListItem>
                            <ListItemText secondary="No tienes notificaciones" />
                        </ListItem>
                    ) : (
                        notifications.slice(0, 5).map((notification) => (
                            <ListItem 
                                key={notification.id} 
                                className={`notification-item ${!notification.isRead ? 'unread' : ''}`}
                                onClick={() => !notification.isRead && handleMarkAsRead(notification.id)}
                            >
                                <ListItemText
                                    primary={notification.content}
                                    secondary={new Date(notification.date).toLocaleDateString()}
                                    slotProps={{
                                        primary: { variant: 'body2' }
                                    }}
                                />
                            </ListItem>
                        ))
                    )}
                </List>
                {notifications.length > 5 && (
                    <Box sx={{ p: 1, textAlign: 'center' }}>
                         <Typography variant="caption" color="text.secondary">Solo se muestran las últimas 5</Typography>
                    </Box>
                )}
            </Menu>
        </>
    );
}
