"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/auth";

// React Icons
import {
    FiChevronLeft,
    FiChevronRight,
    FiClock,
    FiMapPin,
    FiCalendar,
} from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

// Mock schedule data
const scheduleData = {
    Monday: [
        { time: "08:00", duration: 2, course: "CS101", name: "Computer Science", room: "301", color: "#06D6A0" },
        { time: "14:00", duration: 1, course: "PHY101", name: "Physics Lab", room: "Lab 102", color: "#118AB2" },
    ],
    Tuesday: [
        { time: "09:00", duration: 2, course: "MTH201", name: "Calculus II", room: "205", color: "#FFD166" },
        { time: "14:00", duration: 2, course: "ENG102", name: "English Literature", room: "401", color: "#EF476F" },
    ],
    Wednesday: [
        { time: "08:00", duration: 2, course: "CS101", name: "Computer Science", room: "301", color: "#06D6A0" },
        { time: "10:00", duration: 1, course: "PHY101", name: "Physics", room: "Lab 102", color: "#118AB2" },
    ],
    Thursday: [
        { time: "09:00", duration: 2, course: "MTH201", name: "Calculus II", room: "205", color: "#FFD166" },
        { time: "11:00", duration: 1, course: "ENG102", name: "English Literature", room: "401", color: "#EF476F" },
    ],
    Friday: [
        { time: "10:00", duration: 2, course: "CS101", name: "CS Tutorial", room: "301", color: "#06D6A0" },
        { time: "14:00", duration: 1, course: "PHY101", name: "Physics Workshop", room: "Lab 102", color: "#118AB2" },
    ],
};

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function SchedulePage() {
    const { user } = useAuthStore();
    const [currentWeek, setCurrentWeek] = useState(0);

    const today = new Date();
    const currentDayIndex = today.getDay() - 1; // Monday = 0

    const getWeekDates = () => {
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - currentDayIndex + (currentWeek * 7));

        return daysOfWeek.map((_, index) => {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + index);
            return date;
        });
    };

    const weekDates = getWeekDates();

    const getTimeSlotTop = (time) => {
        const [hours] = time.split(":").map(Number);
        return (hours - 8) * 60; // 60px per hour, starting from 8:00
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
        >
            {/* Header */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
                        <FiCalendar className="h-7 w-7 text-primary" />
                        Schedule
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Your weekly class schedule
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => setCurrentWeek(0)} disabled={currentWeek === 0}>
                        Today
                    </Button>
                    <div className="flex items-center border rounded-lg">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setCurrentWeek(prev => prev - 1)}>
                            <FiChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="px-3 text-sm font-medium">
                            {weekDates[0].toLocaleDateString("en-US", { month: "short", day: "numeric" })} - {weekDates[4].toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setCurrentWeek(prev => prev + 1)}>
                            <FiChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </motion.div>

            {/* Schedule Grid */}
            <motion.div variants={fadeInUp}>
                <Card>
                    <CardContent className="p-0 overflow-x-auto">
                        <div className="min-w-[800px]">
                            {/* Days Header */}
                            <div className="grid grid-cols-6 border-b">
                                <div className="p-4 border-r bg-muted/30" />
                                {daysOfWeek.map((day, index) => {
                                    const isToday = currentWeek === 0 && index === currentDayIndex;
                                    return (
                                        <div
                                            key={day}
                                            className={`p-4 text-center border-r last:border-r-0 ${isToday ? "bg-primary/10" : ""}`}
                                        >
                                            <p className={`font-medium ${isToday ? "text-primary" : ""}`}>{day}</p>
                                            <p className="text-2xl font-bold mt-1">{weekDates[index].getDate()}</p>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Time Grid */}
                            <div className="grid grid-cols-6 relative" style={{ height: `${timeSlots.length * 60}px` }}>
                                {/* Time Labels */}
                                <div className="border-r bg-muted/30">
                                    {timeSlots.map((time, index) => (
                                        <div
                                            key={time}
                                            className="h-[60px] px-4 flex items-start pt-2 text-sm text-muted-foreground border-b"
                                        >
                                            {time}
                                        </div>
                                    ))}
                                </div>

                                {/* Day Columns */}
                                {daysOfWeek.map((day, dayIndex) => {
                                    const isToday = currentWeek === 0 && dayIndex === currentDayIndex;
                                    const daySchedule = scheduleData[day] || [];

                                    return (
                                        <div
                                            key={day}
                                            className={`relative border-r last:border-r-0 ${isToday ? "bg-primary/5" : ""}`}
                                        >
                                            {/* Hour lines */}
                                            {timeSlots.map((_, index) => (
                                                <div key={index} className="h-[60px] border-b" />
                                            ))}

                                            {/* Schedule Items */}
                                            {daySchedule.map((item, index) => (
                                                <motion.div
                                                    key={index}
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className="absolute left-1 right-1 rounded-lg p-2 cursor-pointer hover:shadow-md transition-shadow"
                                                    style={{
                                                        top: `${getTimeSlotTop(item.time)}px`,
                                                        height: `${item.duration * 60 - 4}px`,
                                                        backgroundColor: item.color + "20",
                                                        borderLeft: `3px solid ${item.color}`,
                                                    }}
                                                >
                                                    <p className="font-medium text-sm truncate" style={{ color: item.color }}>
                                                        {item.course}
                                                    </p>
                                                    <p className="text-xs truncate">{item.name}</p>
                                                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                                                        <FiMapPin className="h-3 w-3" />
                                                        {item.room}
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Today's Classes Summary */}
            <motion.div variants={fadeInUp}>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <HiOutlineAcademicCap className="h-5 w-5" />
                            Today's Classes
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {(scheduleData[daysOfWeek[currentDayIndex]] || []).map((item, index) => (
                                <div
                                    key={index}
                                    className="p-4 rounded-lg border-l-4"
                                    style={{ borderLeftColor: item.color, backgroundColor: item.color + "10" }}
                                >
                                    <Badge style={{ backgroundColor: item.color, color: "white" }}>
                                        {item.course}
                                    </Badge>
                                    <p className="font-medium mt-2">{item.name}</p>
                                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <FiClock className="h-3 w-3" />
                                            {item.time}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FiMapPin className="h-3 w-3" />
                                            {item.room}
                                        </span>
                                    </div>
                                </div>
                            ))}
                            {(scheduleData[daysOfWeek[currentDayIndex]] || []).length === 0 && (
                                <p className="text-muted-foreground col-span-full text-center py-4">
                                    No classes scheduled for today
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
