import { useState } from "react"

function ChatMessage({ content, user_id, isOwn }) {
    return <div className={`chat ${isOwn ? 'chat-end' : 'chat-start'}`}>
        <div className="chat-bubble">{content}</div>
    </div>
}

export default function Chat() {
    const messageData = [
        {
            content: "Moikka moi!",
            user_id: 1,
            isOwn: false
        },
        {
            content: "No heippa!",
            user_id: 2,
            isOwn: true
        }
    ]
    const [messages, setMessages] = useState(messageData)
    const [newMessage, setNewMessage] = useState('')

    const onInputChange = (e) => {
        setNewMessage(() => e.target.value)
    }

    const sendMessage = () => {

        setMessages((currentMessages) => {
            return [...currentMessages, { content: newMessage, isOwn: true }]
        })

        setNewMessage(() => '')
    }


    return <div className="w-[90%] bg-pink-300 max-w-[500px]">

        <div className="h-72 overflow-y-auto">

            {messages.map((message, i) => <ChatMessage {...message}></ChatMessage>)}

        </div>

        <div className="flex column items-center">
            <textarea className="textarea flex-9" value={newMessage} onChange={onInputChange}></textarea>
            <button className="btn btn-secondary flex-1 " onClick={sendMessage}>Send</button>
        </div>
    </div>
}
