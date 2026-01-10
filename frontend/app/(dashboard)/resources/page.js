"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/lib/auth";

// React Icons
import {
    FiSearch,
    FiFolder,
    FiFileText,
    FiDownload,
    FiGrid,
    FiList,
    FiMoreVertical,
    FiClock,
    FiHardDrive
} from "react-icons/fi";
import {
    BsFilePdf,
    BsFileWord,
    BsFileExcel,
    BsFilePpt
} from "react-icons/bs";

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const resources = [
    { id: 1, name: "Lecture Notes - Week 1", type: "pdf", size: "2.4 MB", date: "Jan 10, 2025", course: "CS101", author: "Dr. Smith" },
    { id: 2, name: "Assignment 1 Guidelines", type: "word", size: "450 KB", date: "Jan 12, 2025", course: "CS101", author: "Dr. Smith" },
    { id: 3, name: "Project Proposal Template", type: "word", size: "1.2 MB", date: "Dec 15, 2024", course: "ENG201", author: "Prof. Johnson" },
    { id: 4, name: "Lab Manual 2025", type: "pdf", size: "5.8 MB", date: "Jan 05, 2025", course: "PHY101", author: "Dr. Brown" },
    { id: 5, name: "Semester Schedule", type: "excel", size: "320 KB", date: "Jan 02, 2025", course: "General", author: "Admin" },
    { id: 6, name: "Presentation - AI Ethics", type: "ppt", size: "8.5 MB", date: "Yesterday", course: "CS101", author: "Dr. Smith" },
];

const folders = [
    { id: 1, name: "Course Materials", count: 12 },
    { id: 2, name: "Assignments", count: 5 },
    { id: 3, name: "Administrative", count: 3 },
    { id: 4, name: "Research Papers", count: 8 },
];

export default function ResourcesPage() {
    const { user } = useAuthStore();
    const [viewMode, setViewMode] = useState("grid");
    const [searchQuery, setSearchQuery] = useState("");

    const getFileIcon = (type) => {
        switch (type) {
            case "pdf": return <BsFilePdf className="h-8 w-8 text-red-500" />;
            case "word": return <BsFileWord className="h-8 w-8 text-blue-500" />;
            case "excel": return <BsFileExcel className="h-8 w-8 text-green-500" />;
            case "ppt": return <BsFilePpt className="h-8 w-8 text-orange-500" />;
            default: return <FiFileText className="h-8 w-8 text-gray-500" />;
        }
    };

    const filteredResources = resources.filter(res =>
        res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.author.toLowerCase().includes(searchQuery.toLowerCase())
    );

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
                        <FiHardDrive className="h-7 w-7 text-primary" />
                        Resources
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Access course materials, documents, and digital library
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex bg-muted rounded-lg p-1">
                        <Button
                            variant={viewMode === 'grid' ? 'default' : 'ghost'}
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setViewMode('grid')}
                        >
                            <FiGrid className="h-4 w-4" />
                        </Button>
                        <Button
                            variant={viewMode === 'list' ? 'default' : 'ghost'}
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setViewMode('list')}
                        >
                            <FiList className="h-4 w-4" />
                        </Button>
                    </div>
                    {(user?.role === 'admin' || user?.role === 'teacher') && (
                        <Button className="gap-2">
                            <FiDownload className="h-4 w-4 rotate-180" /> Upload
                        </Button>
                    )}
                </div>
            </motion.div>

            {/* Search Bar */}
            <motion.div variants={fadeInUp} className="relative max-w-lg">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search content..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                />
            </motion.div>

            {/* Folders Section */}
            <motion.div variants={fadeInUp}>
                <h2 className="text-lg font-semibold mb-4">Folders</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {folders.map(folder => (
                        <Card key={folder.id} className="hover:bg-muted/50 cursor-pointer transition-colors border-none shadow-sm bg-card/50">
                            <CardContent className="p-4 flex items-center gap-3">
                                <FiFolder className="h-10 w-10 text-yellow-500 fill-yellow-500/20" />
                                <div className="overflow-hidden">
                                    <p className="font-medium truncate">{folder.name}</p>
                                    <p className="text-xs text-muted-foreground">{folder.count} files</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </motion.div>

            {/* Files Section */}
            <motion.div variants={fadeInUp}>
                <h2 className="text-lg font-semibold mb-4">Recent Files</h2>

                {viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {filteredResources.map(file => (
                            <motion.div key={file.id} whileHover={{ y: -5 }}>
                                <Card className="h-full hover:shadow-md transition-all">
                                    <CardContent className="p-4">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-3 bg-muted/30 rounded-xl">
                                                {getFileIcon(file.type)}
                                            </div>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 -mt-2">
                                                <FiMoreVertical className="h-4 w-4" />
                                            </Button>
                                        </div>

                                        <h3 className="font-semibold truncate mb-1" title={file.name}>{file.name}</h3>

                                        <div className="flex items-center gap-2 mb-3">
                                            <Badge variant="secondary" className="text-[10px] h-5">{file.course}</Badge>
                                            <span className="text-xs text-muted-foreground">{file.size}</span>
                                        </div>

                                        <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t">
                                            <span className="flex items-center gap-1">
                                                <FiClock className="h-3 w-3" /> {file.date}
                                            </span>
                                            <span>{file.author}</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="p-0">
                            <div className="divide-y">
                                {filteredResources.map(file => (
                                    <div key={file.id} className="flex items-center p-4 hover:bg-muted/30 transition-colors gap-4">
                                        <div className="p-2 bg-muted/30 rounded-lg">
                                            {getFileIcon(file.type)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium truncate">{file.name}</p>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <span>{file.size}</span>
                                                <span>•</span>
                                                <span>{file.date}</span>
                                                <span>•</span>
                                                <span>Uploaded by {file.author}</span>
                                            </div>
                                        </div>
                                        <Badge variant="outline">{file.course}</Badge>
                                        <Button variant="ghost" size="icon">
                                            <FiDownload className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </motion.div>
        </motion.div>
    );
}
