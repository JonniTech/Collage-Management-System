"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import api from "@/lib/api";
import { useAuthStore } from "@/lib/auth";

// React Icons
import {
    FiSearch,
    FiBell,
    FiPlus,
    FiClock,
    FiGlobe,
    FiBookOpen,
} from "react-icons/fi";
import { HiOutlineSpeakerphone } from "react-icons/hi";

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
    const [filter, setFilter] = useState("all");
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAnnouncements = async () => {
        try {
            setLoading(true);
            const response = await api.get("/announcements/");
            setAnnouncements(response.data);
        } catch (error) {
            console.error("Failed to fetch announcements", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    const filteredAnnouncements = announcements.filter((item) => {
        const matchesSearch = item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.content?.toLowerCase().includes(searchQuery.toLowerCase());

        if (filter === "global") return matchesSearch && !item.course_id;
        if (filter === "course") return matchesSearch && item.course_id;
        return matchesSearch;
    });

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
                        Announcements
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Broadcast and manage institutional updates
                    </p>
                </div>
                {(user?.role === "admin" || user?.role === "teacher") && (
                    <Button className="gap-2" size="lg">
                        <FiPlus className="h-5 w-5" />
                        New Announcement
                    </Button>
                )}
            </motion.div>

            {/* Search and Filters */}
            <motion.div variants={fadeInUp} className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Search announcements..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-12 h-12 text-base"
                    />
                </div>
                <div className="flex bg-muted/50 p-1 rounded-lg border w-full lg:w-auto overflow-x-auto">
                    <Button
                        variant={filter === "all" ? "default" : "ghost"}
                        className="h-10 px-4 rounded-md"
                        onClick={() => setFilter("all")}
                    >
                        All
                    </Button>
                    <Button
                        variant={filter === "global" ? "default" : "ghost"}
                        className="h-10 px-4 rounded-md gap-2"
                        onClick={() => setFilter("global")}
                    >
                        <FiGlobe className="h-4 w-4" /> Global
                    </Button>
                    <Button
                        variant={filter === "course" ? "default" : "ghost"}
                        className="h-10 px-4 rounded-md gap-2"
                        onClick={() => setFilter("course")}
                    >
                        <FiBookOpen className="h-4 w-4" /> Courses
                    </Button>
                </div>
            </motion.div>

            {/* Announcements Grid */}
            <div className="grid gap-4">
                {loading ? (
                    [...Array(4)].map((_, i) => (
                        <Card key={i} className="animate-pulse">
                            <CardHeader>
                                <div className="h-6 w-1/3 bg-muted rounded" />
                                <div className="h-4 w-1/4 bg-muted rounded mt-2" />
                            </CardHeader>
                            <CardContent>
                                <div className="h-16 w-full bg-muted rounded" />
                            </CardContent>
                        </Card>
                    ))
                ) : filteredAnnouncements.map((item, idx) => (
                    <motion.div key={item.id} variants={fadeInUp}>
                        <Card className={cn(
                            "shadow-sm hover:shadow-md transition-shadow relative overflow-hidden",
                            item.is_new && "border-primary/50"
                        )}>
                            {item.is_new && (
                                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/20 to-transparent flex justify-end p-2">
                                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                                </div>
                            )}
                            <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <Badge variant={item.priority === 'high' ? 'destructive' : 'secondary'} className="capitalize">
                                                {item.priority} Priority
                                            </Badge>
                                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                                                <FiClock className="h-3 w-3" />
                                                {new Date(item.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {item.content}
                                        </p>
                                        <div className="mt-4 flex items-center gap-2">
                                            {item.course && (
                                                <Badge variant="outline">
                                                    {item.course.code}
                                                </Badge>
                                            )}
                                            {!item.course_id && (
                                                <Badge variant="outline" className="gap-1">
                                                    <FiGlobe className="h-3 w-3" /> Global
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                    <div className="md:w-48 md:border-l md:pl-6 flex flex-col justify-center items-start gap-3">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                                                    {item.author?.full_name?.split(" ").map(n => n[0]).join("") || "AD"}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="text-sm">
                                                <p className="font-medium leading-none">{item.author?.full_name || "System"}</p>
                                                <p className="text-xs text-muted-foreground mt-0.5">Author</p>
                                            </div>
                                        </div>
                                        <Button variant="outline" size="sm" className="w-full">
                                            Mark Read
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}

                {!loading && filteredAnnouncements.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                        <FiBell className="h-12 w-12 mb-4 opacity-20" />
                        <p className="text-lg font-medium">No announcements found</p>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
