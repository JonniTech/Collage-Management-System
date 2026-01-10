"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuthStore } from "@/lib/auth";

// React Icons
import {
    FiSend,
    FiSearch,
    FiMoreVertical,
    FiPhone,
    FiVideo,
    FiImage,
    FiPaperclip,
    FiSmile
} from "react-icons/fi";

const contacts = [
    { id: 1, name: "Dr. Alice Smith", role: "Teacher", status: "online", lastMsg: "See you in class tomorrow!", time: "10:30 AM", unread: 2 },
    { id: 2, name: "Prof. Michael Johnson", role: "Teacher", status: "offline", lastMsg: "Please submit the assignment by Friday.", time: "Yesterday", unread: 0 },
    { id: 3, name: "Student Group A", role: "Group", status: "online", lastMsg: "John: I'll handle the presentation.", time: "Yesterday", unread: 5 },
    { id: 4, name: "Admin Office", role: "Admin", status: "online", lastMsg: "Your fee receipt has been generated.", time: "Jan 10", unread: 0 },
];

const initialMessages = [
    { id: 1, senderId: 2, text: "Hello! Just a reminder about the assignment.", time: "Yesterday, 2:00 PM" },
    { id: 2, senderId: "me", text: "Hi Professor, yes I'm working on it.", time: "Yesterday, 2:05 PM" },
    { id: 3, senderId: 2, text: "Great. Let me know if you have questions.", time: "Yesterday, 2:10 PM" },
    { id: 4, senderId: "me", text: "Will do, thank you!", time: "Yesterday, 2:11 PM" },
];

export default function MessagesPage() {
    const { user } = useAuthStore();
    const [selectedContact, setSelectedContact] = useState(contacts[0]);
    const [messageInput, setMessageInput] = useState("");
    const [messages, setMessages] = useState(initialMessages);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!messageInput.trim()) return;

        const newMsg = {
            id: messages.length + 1,
            senderId: "me",
            text: messageInput,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages([...messages, newMsg]);
        setMessageInput("");
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-4">
            {/* Contacts Sidebar */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="w-full md:w-80 flex flex-col gap-4"
            >
                <Card className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <div className="relative">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search messages..." className="pl-9" />
                        </div>
                    </div>
                    <ScrollArea className="flex-1">
                        <div className="space-y-1 p-2">
                            {contacts.map(contact => (
                                <div
                                    key={contact.id}
                                    onClick={() => setSelectedContact(contact)}
                                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${selectedContact.id === contact.id ? "bg-primary/10" : "hover:bg-muted"}`}
                                >
                                    <div className="relative">
                                        <Avatar>
                                            <AvatarFallback className="bg-primary/20 text-primary">
                                                {contact.name.split(" ").map(n => n[0]).join("")}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background ${contact.status === 'online' ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <p className="font-medium truncate text-sm">{contact.name}</p>
                                            <span className="text-xs text-muted-foreground">{contact.time}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate">{contact.lastMsg}</p>
                                    </div>
                                    {contact.unread > 0 && (
                                        <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold">
                                            {contact.unread}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </Card>
            </motion.div>

            {/* Chat Area */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex-1 flex flex-col"
            >
                <Card className="h-full flex flex-col overflow-hidden">
                    {/* Chat Header */}
                    <div className="p-4 border-b flex items-center justify-between bg-card/50 backdrop-blur">
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarFallback className="bg-primary/20 text-primary">
                                    {selectedContact.name.split(" ").map(n => n[0]).join("")}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="font-semibold">{selectedContact.name}</h3>
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <span className={`w-2 h-2 rounded-full ${selectedContact.status === 'online' ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    {selectedContact.status === 'online' ? 'Online' : 'Offline'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon"><FiPhone className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon"><FiVideo className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon"><FiMoreVertical className="h-4 w-4" /></Button>
                        </div>
                    </div>

                    {/* Messages List */}
                    <ScrollArea className="flex-1 p-4 bg-muted/20">
                        <div className="space-y-4">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[70%] rounded-2xl p-3 px-4 ${msg.senderId === 'me'
                                            ? 'bg-primary text-primary-foreground rounded-br-none'
                                            : 'bg-card border rounded-bl-none shadow-sm'
                                        }`}>
                                        <p className="text-sm">{msg.text}</p>
                                        <p className={`text-[10px] mt-1 opacity-70 ${msg.senderId === 'me' ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                                            {msg.time}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>

                    {/* Input Area */}
                    <div className="p-4 border-t bg-card">
                        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                            <Button type="button" variant="ghost" size="icon" className="text-muted-foreground">
                                <FiPaperclip className="h-5 w-5" />
                            </Button>
                            <Input
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1"
                            />
                            <Button type="button" variant="ghost" size="icon" className="text-muted-foreground">
                                <FiSmile className="h-5 w-5" />
                            </Button>
                            <Button type="submit" size="icon" disabled={!messageInput.trim()}>
                                <FiSend className="h-4 w-4" />
                            </Button>
                        </form>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
}
