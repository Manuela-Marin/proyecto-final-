import { Client, type IMessage } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import type { Message } from '../types'

const WS_URL = 'http://localhost:8080/ws'

let client: Client | null = null

export function connectMessages(
    userId: number,
    token: string | null,
    onMessage: (message: Message) => void,
): () => void {
    client = new Client({
        webSocketFactory: () => new SockJS(WS_URL) as WebSocket,
        connectHeaders: token ? { Authorization: `Bearer ${token}` } : {},
        reconnectDelay: 5000,
        onConnect: () => {
            client?.subscribe(`/topic/messages/${userId}`, (frame: IMessage) => {
                try {
                    const payload = JSON.parse(frame.body) as Message
                    onMessage(payload)
                } catch (err) {
                    console.error('[v0] Error parseando mensaje WS:', err)
                }
            })
        },
        onStompError: (frame) => {
            console.error('[v0] Error STOMP:', frame.headers['message'])
        },
    })

    client.activate()

    return () => {
        client?.deactivate()
        client = null
    }
}
