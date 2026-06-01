"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import api from "@/lib/api";
import { useAuthStore } from "@/lib/auth";
import party from "party-js";

// React Icons
import {
    FiChevronLeft,
    FiChevronRight,
    FiClock,
    FiMapPin,
    FiCalendar,
    FiActivity,
} from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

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
    const [scheduleData, setScheduleData] = useState({});
    const [loading, setLoading] = useState(true);

    const today = new Date();
    const currentDayIndex = today.getDay() - 1;

    const fetchSchedule = async () => {
        try {
            setLoading(true);
            const response = await api.get("/schedules/");

            // Reformat data for the grid
            const formatted = {};
            daysOfWeek.forEach(day => formatted[day] = []);

            response.data.forEach(item => {
                const day = item.day_of_week;
                if (formatted[day]) {
                    formatted[day].push({
                        id: item.id,
                        time: item.start_time,
                        duration: 1, // Simplified
                        course: item.course?.code || "COURSE",
                        name: item.course?.name || "Class",
                        room: item.room || "Room",
                        color: ["#06D6A0", "#118AB2", "#FFD166", "#EF476F", "#073B4C"][Math.floor(Math.random() * 5)],
                    });
                }
            });
            setScheduleData(formatted);
        } catch (error) {
            console.error("Failed to fetch schedule", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSchedule();
    }, []);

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
        return (hours - 8) * 80;
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-8"
        >
            {/* Header */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Schedule
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Weekly academic calendar
                    </p>
                </div>
                <div className="flex items-center gap-4 bg-muted/50 p-2 rounded-lg border">
                    <Button variant="ghost" size="sm" onClick={() => setCurrentWeek(0)} disabled={currentWeek === 0}>
                        Current Week
                    </Button>
                    <div className="flex items-center border-l pl-4 gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setCurrentWeek(prev => prev - 1)}>
                            <FiChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="text-sm font-semibold whitespace-nowrap min-w-[100px] text-center">
                            {weekDates[0].toLocaleDateString("en-US", { month: "short", day: "numeric" })} - {weekDates[4].toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                        <Button variant="ghost" size="icon" onClick={() => setCurrentWeek(prev => prev + 1)}>
                            <FiChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </motion.div>

            {/* Schedule Grid */}
            <motion.div variants={fadeInUp}>
                <Card className="overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <div className="min-w-[1000px]">
                            {/* Days Header */}
                            <div className="grid grid-cols-6 border-b bg-muted/30">
                                <div className="p-4 border-r flex items-center justify-center">
                                    <FiActivity className="h-5 w-5 text-muted-foreground" />
                                </div>
                                {daysOfWeek.map((day, index) => {
                                    const isToday = currentWeek === 0 && index === currentDayIndex;
                                    return (
                                        <div
                                            key={day}
                                            className={cn(
                                                "p-4 text-center border-r last:border-r-0",
                                                isToday && "bg-primary/5"
                                            )}
                                        >
                                            <p className={cn("text-xs font-bold uppercase tracking-wider", isToday ? "text-primary" : "text-muted-foreground")}>{day}</p>
                                            <p className="text-xl font-bold mt-1">{weekDates[index].getDate()}</p>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Time Grid */}
                            <div className="grid grid-cols-6 relative bg-card" style={{ height: `${timeSlots.length * 80}px` }}>
                                {/* Time Labels */}
                                <div className="border-r bg-muted/10">
                                    {timeSlots.map((time, index) => (
                                        <div
                                            key={time}
                                            className="h-[80px] px-4 flex items-center justify-center text-xs font-medium text-muted-foreground border-b last:border-b-0"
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
                                            className={cn(
                                                "relative border-r last:border-r-0",
                                                isToday && "bg-primary/5"
                                            )}
                                        >
                                            {/* Hour lines */}
                                            {timeSlots.map((_, index) => (
                                                <div key={index} className="h-[80px] border-b last:border-b-0" />
                                            ))}

                                            {/* Schedule Items */}
                                            {daySchedule.map((item, index) => (
                                                <motion.div
                                                    key={item.id}
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    whileHover={{ scale: 1.02, zIndex: 10 }}
                                                    className="absolute left-1 right-1 rounded-md p-3 cursor-pointer shadow-sm border border-black/5 overflow-hidden group"
                                                    style={{
                                                        top: `${getTimeSlotTop(item.time) + 2}px`,
                                                        height: `${item.duration * 80 - 4}px`,
                                                        backgroundColor: item.color + "30", // Transparent background
                                                        borderLeftWidth: "4px",
                                                        borderLeftColor: item.color,
                                                    }}
                                                    onClick={(e) => party.confetti(e.target)}
                                                >
                                                    <div className="flex flex-col h-full justify-between">
                                                        <div>
                                                            <div className="flex items-center justify-between mb-1">
                                                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-sm bg-white/50 dark:bg-black/20" style={{ color: item.color }}>
                                                                    {item.course}
                                                                </span>
                                                            </div>
                                                            <p className="font-semibold text-xs leading-tight line-clamp-2">{item.name}</p>
                                                        </div>
                                                        <div className="flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground">
                                                            <FiMapPin className="h-3 w-3" />
                                                            {item.room}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </Card>
            </motion.div>

            {/* Daily Intelligence Summary */}
            <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-lg font-bold">Active Sessions</CardTitle>
                        <HiOutlineAcademicCap className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4 pt-4">
                            {(scheduleData[daysOfWeek[currentDayIndex]] || []).length > 0 ? (
                                (scheduleData[daysOfWeek[currentDayIndex]] || []).slice(0, 2).map((item, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded-md flex items-center justify-center text-xs font-bold text-white shadow-sm" style={{ backgroundColor: item.color }}>
                                                {item.course[0]}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm">{item.name}</p>
                                                <p className="text-xs text-muted-foreground flex items-center gap-1"><FiClock className="h-3 w-3" /> {item.time}</p>
                                            </div>
                                        </div>
                                        <Badge variant="outline" className="text-[10px]">{item.room}</Badge>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center py-6 text-muted-foreground text-sm">No classes scheduled for today.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-lg font-bold">Schedule Optimization</CardTitle>
                        <FiActivity className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col items-center justify-center py-4">
                            <div className="relative h-24 w-24">
                                <svg className="h-full w-full" viewBox="0 0 36 36">
                                    <path
                                        className="stroke-muted"
                                        strokeWidth="3"
                                        fill="none"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                    <path
                                        className="stroke-primary transition-all duration-1000 ease-out"
                                        strokeWidth="3"
                                        strokeDasharray="85, 100"
                                        strokeLinecap="round"
                                        fill="none"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center font-bold text-xl">85%</div>
                            </div>
                            <p className="text-xs font-medium text-center mt-4 text-muted-foreground">Resource utilization efficiency</p>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
