'use client';

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MOCK_RECOGNITIONS } from "@/lib/placeholder-data";
import { RecognitionResult } from "@/lib/definitions";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { formatDistanceToNow } from "date-fns";

const MAX_EVENTS = 10;

function getInitials(name: string) {
    return name.split(' ').map(n => n[0]).join('');
}

export default function LiveFeed() {
    const [events, setEvents] = useState<RecognitionResult[]>([]);

    useEffect(() => {
        const initialEvents = MOCK_RECOGNITIONS.slice(0, 4).map(e => ({...e, timestamp: new Date().toISOString()}));
        setEvents(initialEvents);

        const intervalId = setInterval(() => {
            setEvents(prevEvents => {
                const newEvent = { ...MOCK_RECOGNITIONS[Math.floor(Math.random() * MOCK_RECOGNITIONS.length)], timestamp: new Date().toISOString() };
                const updatedEvents = [newEvent, ...prevEvents];
                if (updatedEvents.length > MAX_EVENTS) {
                    return updatedEvents.slice(0, MAX_EVENTS);
                }
                return updatedEvents;
            });
        }, 5000); // Add a new event every 5 seconds

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="space-y-4">
            <AnimatePresence initial={false}>
                {events.map((event, index) => (
                    <motion.div
                        key={event.timestamp}
                        layout
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        className="flex items-center gap-4"
                    >
                        <Avatar>
                            <AvatarFallback>{getInitials(event.studentName)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="font-medium text-sm">{event.studentName} <span className="text-muted-foreground">({event.rollNo})</span></p>
                            <p className="text-xs text-green-600">Marked Present</p>
                        </div>
                        <div className="text-right text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(event.timestamp), { addSuffix: true })}
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
            {events.length === 0 && (
                 <p className="text-sm text-muted-foreground text-center py-4">Waiting for session to start...</p>
            )}
        </div>
    );
}
