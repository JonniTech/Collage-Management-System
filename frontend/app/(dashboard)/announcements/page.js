"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/lib/auth";

// React Icons
import {
    FiSearch,
    FiBell,
    FiPlus,
    FiClock,
    FiGlobe,
    FiBookOpen,
    FiFilter,
} from "react-icons/fi";
import { HiOutlineSpeakerphone } from "react-icons/hi";

// Mock announcements
const announcements = [
    {
        id: 1,
        title: "Mid-term Examination Schedule Released",
        content: "The mid-term examination schedule for all departments has been released. Please check your student portal for detailed timings and venues. Examinations will begin from January 20th, 2025.",
        author: { name: "Admin Office", role: "admin" },
        date: "2025-01-10",
        time: "10:30 AM",
        isGlobal: true,
        isNew: true,
        course: null,
        priority: "high",
    },
    {
        id: 2,
        title: "Library Extended Hours During Exam Period",
        content: "The central library will remain open until 11:00 PM during the examination period (January 15-30). Students are encouraged to utilize this facility for their exam preparations.",
        author: { name: "Library Department", role: "admin" },
        date: "2025-01-08",
        time: "2:00 PM",
        isGlobal: true,
        isNew: true,
        course: null,
        priority: "medium",
    },
    {
        id: 3,
        title: "CS101: Assignment 3 Deadline Extended",
        content: "Due to popular request, the deadline for Assignment 3 has been extended to January 15th. Please ensure timely submission through the course portal.",
        author: { name: "Dr. Sarah Smith", role: "teacher" },
        date: "2025-01-07",
        time: "4:15 PM",
        isGlobal: false,
        isNew: false,
        course: "CS101",
        priority: "low",
    },
    {
        id: 4,
        title: "Campus Sports Day Registration",
        content: "Registration for the annual Sports Day is now open! Interested students can register through the student portal. Events include track and field, swimming, basketball, and more.",
        author: { name: "Sports Committee", role: "admin" },
        date: "2025-01-05",
        time: "9:00 AM",
        isGlobal: true,
        isNew: false,
        course: null,
        priority: "medium",
    },
    {
        id: 5,
        title: "MTH201: Extra Tutorial Session",
        content: "An additional tutorial session will be held on Saturday, January 12th at 10:00 AM in Room 205. Topics covered will include integration by parts and partial fractions.",
        author: { name: "Prof. Michael Johnson", role: "teacher" },
        date: "2025-01-04",
        time: "11:30 AM",
        isGlobal: false,
        isNew: false,
        course: "MTH201",
        priority: "medium",
    },
];

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function AnnouncementsPage() {
    const { user } = useAuthStore();
    const [searchQuery, setSearchQuery] = useState("");
    const [filter, setFilter] = useState("all"); // all, global, course

    const filteredAnnouncements = announcements.filter((item) => {
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.content.toLowerCase().includes(searchQuery.toLowerCase());

        if (filter === "global") return matchesSearch && item.isGlobal;
        if (filter === "course") return matchesSearch && !item.isGlobal;
        return matchesSearch;
    });

    const getPriorityColor = (priority) => {
        switch (priority) {
            case "high": return "bg-red-500";
            case "medium": return "bg-yellow-500";
            default: return "bg-green-500";
        }
    };

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) return "Today";
        if (days === 1) return "Yesterday";
        if (days < 7) return `${days} days ago`;
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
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
                        <HiOutlineSpeakerphone className="h-7 w-7 text-primary" />
                        Announcements
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Stay updated with the latest news and notices
                    </p>
                </div>
                {(user?.role === "admin" || user?.role === "teacher") && (
                    <Button className="gap-2">
                        <FiPlus className="h-4 w-4" />
                        New Announcement
                    </Button>
                )}
            </motion.div>

            {/* Search and Filter */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search announcements..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant={filter === "all" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setFilter("all")}
                    >
                        All
                    </Button>
                    <Button
                        variant={filter === "global" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setFilter("global")}
                        className="gap-1"
                    >
                        <FiGlobe className="h-3 w-3" />
                        Global
                    </Button>
                    <Button
                        variant={filter === "course" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setFilter("course")}
                        className="gap-1"
                    >
                        <FiBookOpen className="h-3 w-3" />
                        Course
                    </Button>
                </div>
            </motion.div>

            {/* Announcements List */}
            <motion.div variants={fadeInUp} className="space-y-4">
                {filteredAnnouncements.map((announcement) => (
                    <motion.div
                        key={announcement.id}
                        variants={fadeInUp}
                        whileHover={{ x: 4 }}
                    >
                        <Card className={`hover:border-primary/30 transition-all ${announcement.isNew ? "border-l-4 border-l-primary" : ""}`}>
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    {/* Priority Indicator */}
                                    <div className={`w-2 h-2 rounded-full mt-2 ${getPriorityColor(announcement.priority)}`} />

                                    <div className="flex-1 min-w-0">
                                        {/* Header */}
                                        <div className="flex items-start justify-between gap-4 mb-2">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <h3 className="font-semibold text-lg">{announcement.title}</h3>
                                                {announcement.isNew && (
                                                    <Badge className="bg-primary text-primary-foreground">New</Badge>
                                                )}
                                                {announcement.course && (
                                                    <Badge variant="outline">{announcement.course}</Badge>
                                                )}
                                                {announcement.isGlobal && (
                                                    <Badge variant="secondary" className="gap-1">
                                                        <FiGlobe className="h-3 w-3" />
                                                        Global
                                                    </Badge>
                                                )}
                                            </div>
                                            <span className="text-sm text-muted-foreground whitespace-nowrap">
                                                {formatDate(announcement.date)}
                                            </span>
                                        </div>

                                        {/* Content */}
                                        <p className="text-muted-foreground mb-4">
                                            {announcement.content}
                                        </p>

                                        {/* Footer */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Avatar className="h-6 w-6">
                                                    <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
                                                        {announcement.author.name.split(" ").map(n => n[0]).join("")}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <span className="text-sm font-medium">{announcement.author.name}</span>
                                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <FiClock className="h-3 w-3" />
                                                    {announcement.time}
                                                </span>
                                            </div>
                                            <Button variant="ghost" size="sm">
                                                Read More
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}

                {filteredAnnouncements.length === 0 && (
                    <div className="text-center py-12">
                        <FiBell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium">No announcements found</h3>
                        <p className="text-muted-foreground">
                            Try adjusting your search or filters
                        </p>
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
}
