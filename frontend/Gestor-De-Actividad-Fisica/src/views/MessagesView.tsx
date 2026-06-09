import { useEffect, useState, useMemo, useRef } from 'react'
import {
    Container,
    Grid,
    Paper,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    ListItemAvatar,
    Avatar,
    Typography,
    Box,
    Divider,
    TextField,
    IconButton,
    Tab,
    Tabs,
} from '@mui/material'

import SendIcon from '@mui/icons-material/Send'
import PersonIcon from '@mui/icons-material/Person'

import { useSelector, useDispatch } from 'react-redux'

import type { AppDispatch, RootState } from '../context/store'

import {
    fetchInboxThunk,
    fetchConversationThunk,
    sendMessageThunk,
    messageReceived,
} from '../context/messagesSlice'

import { fetchUsersThunk } from '../context/usersSlice'
import { connectMessages } from '../services/websocketService'

import PageHeader from '../components/PageHeader'

import type { Message, User } from '../types'

import './MessagesView.css'

export default function MessagesView() {
    const dispatch = useDispatch<AppDispatch>()

    const {
        inbox,
        activeConversation,
        submitting,
    } = useSelector((state: RootState) => state.messages)

    const { data: allUsers } = useSelector(
        (state: RootState) => state.users,
    )

    const {
        user: currentUser,
        profile,
        token,
    } = useSelector((state: RootState) => state.auth)

    const [tab, setTab] = useState(0)
    const [selectedUser, setSelectedUser] =
        useState<User | null>(null)

    const [messageText, setMessageText] = useState('')

    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        dispatch(fetchInboxThunk())
        dispatch(fetchUsersThunk())
    }, [dispatch])

    useEffect(() => {
        if (!profile?.id) return
        
        const disconnect = connectMessages(
            profile.id,
            token,
            (incoming) => {
                dispatch(messageReceived(incoming))
            }
        )

        return () => {
            disconnect()
        }
    }, [dispatch, profile?.id, token])

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop =
                scrollRef.current.scrollHeight
        }
    }, [activeConversation])

    const handleUserSelect = (user: User) => {
        setSelectedUser(user)
        dispatch(fetchConversationThunk(user.id))
    }

    const handleSendMessage = async (
        e: React.FormEvent,
    ) => {
        e.preventDefault()

        if (!selectedUser || !messageText.trim()) return

        await dispatch(
            sendMessageThunk({
                receiverId: selectedUser.id,
                content: messageText,
            }),
        )

        setMessageText('')
    }

    const currentEmail =
        profile?.email ?? currentUser ?? ''

    const currentName =
        profile?.name ?? currentUser ?? ''

    const filteredUsers = useMemo(() => {
        return allUsers.filter(
            (u) => u.email !== currentEmail,
        )
    }, [allUsers, currentEmail])

    const uniqueChats = useMemo(() => {
        const chats: Record<number, Message> = {}

        inbox.forEach((msg) => {
            const otherUser =
                msg.sender.name === currentName
                    ? msg.receiver
                    : msg.sender

            if (!chats[otherUser.id]) {
                chats[otherUser.id] = msg
            }
        })

        return Object.values(chats)
    }, [inbox, currentName])

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <PageHeader
                title="Mensajería"
                subtitle="Comunícate con otros miembros de la comunidad"
            />

            <Grid
                container
                spacing={0}
                component={Paper}
                variant="outlined"
                sx={{
                    height: '70vh',
                    overflow: 'hidden',
                }}
            >
                {/* Sidebar */}
                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{
                        borderRight: 1,
                        borderColor: 'divider',
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <Tabs
                        value={tab}
                        onChange={(_, val) => setTab(val)}
                        variant="fullWidth"
                    >
                        <Tab label="Chats" />
                        <Tab label="Contactos" />
                    </Tabs>

                    <Divider />

                    <Box
                        sx={{
                            flexGrow: 1,
                            overflowY: 'auto',
                        }}
                    >
                        {tab === 0 ? (
                            <List disablePadding>
                                {uniqueChats.map((msg) => {
                                    const otherUser =
                                        msg.sender.name === currentName
                                            ? msg.receiver
                                            : msg.sender

                                    return (
                                        <ListItem
                                            key={msg.id}
                                            disablePadding
                                        >
                                            <ListItemButton
                                                selected={
                                                    selectedUser?.id ===
                                                    otherUser.id
                                                }
                                                onClick={() =>
                                                    handleUserSelect({
                                                        id: otherUser.id,
                                                        name: otherUser.name,
                                                    } as User)
                                                }
                                            >
                                                <ListItemAvatar>
                                                    <Avatar>
                                                        <PersonIcon />
                                                    </Avatar>
                                                </ListItemAvatar>

                                                <ListItemText
                                                    primary={otherUser.name}
                                                    secondary={msg.content}
                                                    slotProps={{
                                                        secondary: {
                                                            noWrap: true,
                                                        },
                                                    }}
                                                />
                                            </ListItemButton>
                                        </ListItem>
                                    )
                                })}
                            </List>
                        ) : (
                            <List disablePadding>
                                {filteredUsers.map((u) => (
                                    <ListItem
                                        key={u.id}
                                        disablePadding
                                    >
                                        <ListItemButton
                                            selected={
                                                selectedUser?.id ===
                                                u.id
                                            }
                                            onClick={() =>
                                                handleUserSelect(u)
                                            }
                                        >
                                            <ListItemAvatar>
                                                <Avatar>
                                                    <PersonIcon />
                                                </Avatar>
                                            </ListItemAvatar>

                                            <ListItemText
                                                primary={u.name}
                                                secondary={u.email}
                                            />
                                        </ListItemButton>
                                    </ListItem>
                                ))}
                            </List>
                        )}
                    </Box>
                </Grid>

                {/* Chat Window */}
                <Grid
                    size={{ xs: 12, md: 8 }}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        bgcolor: 'action.hover',
                    }}
                >
                    {selectedUser ? (
                        <>
                            <Box
                                sx={{
                                    p: 2,
                                    bgcolor:
                                        'background.paper',
                                    borderBottom: 1,
                                    borderColor:
                                        'divider',
                                }}
                            >
                                <Typography
                                    variant="subtitle1"
                                    sx={{
                                        fontWeight: 600,
                                    }}
                                >
                                    {selectedUser.name}
                                </Typography>
                            </Box>

                            <Box
                                ref={scrollRef}
                                sx={{
                                    flexGrow: 1,
                                    p: 2,
                                    overflowY: 'auto',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 1,
                                }}>

                                {activeConversation?.map((msg) => {
                                    const isMine = msg.sender.name === currentName
                                    return (
                                        <Box
                                            key={msg.id}
                                            sx={{
                                                alignSelf: isMine ? 'flex-end' : 'flex-start',
                                                bgcolor: isMine ? 'primary.main' : 'background.paper',
                                                color: isMine ? 'primary.contrastText' : 'text.primary',
                                                px: 2, py: 1, borderRadius: 2, maxWidth: '70%',
                                            }}
                                        >
                                            <Typography variant="body2">{msg.content}</Typography>
                                        </Box>
                                    )
                                })}

                            </Box>

                            <Box
                                component="form"
                                onSubmit={
                                    handleSendMessage
                                }
                                sx={{
                                    p: 2,
                                    bgcolor:
                                        'background.paper',
                                    borderTop: 1,
                                    borderColor:
                                        'divider',
                                    display: 'flex',
                                    gap: 1,
                                }}
                            >
                                <TextField
                                    fullWidth
                                    placeholder="Escribe un mensaje..."
                                    size="small"
                                    value={messageText}
                                    onChange={(e) =>
                                        setMessageText(
                                            e.target.value,
                                        )
                                    }
                                    disabled={submitting}
                                />

                                <IconButton
                                    color="primary"
                                    type="submit"
                                    disabled={
                                        submitting ||
                                        !messageText.trim()
                                    }
                                >
                                    <SendIcon />
                                </IconButton>
                            </Box>
                        </>
                    ) : (
                        <Box
                            sx={{
                                flexGrow: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent:
                                    'center',
                            }}
                        >
                            <Typography color="text.secondary">
                                Selecciona un chat para
                                comenzar a mensajear
                            </Typography>
                        </Box>
                    )}
                </Grid>
            </Grid>
        </Container>
    )
}