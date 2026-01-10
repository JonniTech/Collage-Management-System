"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useAuthStore } from "@/lib/auth";
import api from "@/lib/api";

// React Icons
import {
    FiSearch,
    FiFilter,
    FiMoreVertical,
    FiPlus,
    FiEdit2,
    FiTrash2,
    FiUserCheck,
    FiUserX,
    FiMail,
    FiPhone,
} from "react-icons/fi";

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function UsersPage() {
    const { user } = useAuthStore();
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");

    // Mock data for initial invalidation or fallback
    const mockUsers = [
        {
            id: "1",
            full_name: "Dr. Alice Smith",
            email: "alice@college.edu",
            role: "teacher",
            credential_id: "STAFF/001",
            department: "Computer Science",
            status: "active",
            last_login: "2 hours ago",
        },
        {
            id: "2",
            full_name: "John Doe",
            email: "john@college.edu",
            role: "student",
            credential_id: "REG/2024/005",
            department: "Engineering",
            status: "active",
            last_login: "1 day ago",
        },
        {
            id: "3",
            full_name: "Admin User",
            email: "admin@college.edu",
            role: "admin",
            credential_id: "ADMIN/001",
            department: "Administration",
            status: "active",
            last_login: "Just now",
        },
        {
            id: "4",
            full_name: "Jane Wilson",
            email: "jane@college.edu",
            role: "student",
            credential_id: "REG/2024/012",
            department: "Business",
            status: "inactive",
            last_login: "5 days ago",
        },
        {
            id: "5",
            full_name: "Prof. Bob Johnson",
            email: "bob@college.edu",
            role: "teacher",
            credential_id: "STAFF/002",
            department: "Mathematics",
            status: "active",
            last_login: "3 hours ago",
        },
    ];

    useEffect(() => {
        // Simulate API fetch
        const fetchUsers = async () => {
            try {
                setLoading(true);
                // const response = await api.get("/users");
                // setUsers(response.data);

                // Simulating network delay
                setTimeout(() => {
                    setUsers(mockUsers);
                    setLoading(false);
                }, 800);
            } catch (error) {
                console.error("Failed to fetch users", error);
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const filteredUsers = users.filter((u) => {
        const matchesSearch =
            u.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.credential_id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRole = roleFilter === "all" || u.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    if (user?.role !== "admin") {
        // Basic protection for non-admin users (could also be handled in middleware or layout)
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
                <p className="text-muted-foreground">You do not have permission to view this page.</p>
            </div>
        );
    }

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
                        <FiUserCheck className="h-7 w-7 text-primary" />
                        User Management
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Manage students, faculty, and staff accounts
                    </p>
                </div>
                <Button className="gap-2">
                    <FiPlus className="h-4 w-4" />
                    Add New User
                </Button>
            </motion.div>

            {/* Filters */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search users by name, email, or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="gap-2">
                                <FiFilter className="h-4 w-4" />
                                Role: {roleFilter === "all" ? "All" : roleFilter.charAt(0).toUpperCase() + roleFilter.slice(1)}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Filter by Role</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setRoleFilter("all")}>All Roles</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setRoleFilter("student")}>Student</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setRoleFilter("teacher")}>Teacher</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setRoleFilter("admin")}>Admin</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setRoleFilter("parent")}>Parent</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </motion.div>

            {/* Users Table */}
            <motion.div variants={fadeInUp}>
                <Card>
                    <CardHeader className="p-0 sm:p-6 sm:pb-2">
                        {/* Mobile-friendly header removed or adjusted */}
                    </CardHeader>
                    <CardContent className="p-0 sm:p-6">
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[250px]">User</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Department</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="hidden md:table-cell">Last Login</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loading ? (
                                        [...Array(5)].map((_, i) => (
                                            <TableRow key={i}>
                                                <TableCell><div className="h-10 w-40 bg-muted/50 rounded animate-pulse" /></TableCell>
                                                <TableCell><div className="h-6 w-20 bg-muted/50 rounded animate-pulse" /></TableCell>
                                                <TableCell><div className="h-6 w-32 bg-muted/50 rounded animate-pulse" /></TableCell>
                                                <TableCell><div className="h-6 w-16 bg-muted/50 rounded animate-pulse" /></TableCell>
                                                <TableCell className="hidden md:table-cell"><div className="h-6 w-24 bg-muted/50 rounded animate-pulse" /></TableCell>
                                                <TableCell><div className="h-8 w-8 bg-muted/50 rounded animate-pulse ml-auto" /></TableCell>
                                            </TableRow>
                                        ))
                                    ) : filteredUsers.length > 0 ? (
                                        filteredUsers.map((u) => (
                                            <TableRow key={u.id}>
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarImage src={u.avatar} />
                                                            <AvatarFallback className="bg-primary/10 text-primary">
                                                                {u.full_name.split(" ").map(n => n[0]).join("").substring(0, 2)}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <div>
                                                            <p className="font-medium">{u.full_name}</p>
                                                            <p className="text-xs text-muted-foreground">{u.email}</p>
                                                            <p className="text-xs text-muted-foreground md:hidden">{u.credential_id}</p>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant={
                                                        u.role === "admin" ? "destructive" :
                                                            u.role === "teacher" ? "default" :
                                                                "secondary"
                                                    }>
                                                        {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>{u.department}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className={
                                                        u.status === "active" ? "text-green-600 border-green-200 bg-green-50" : "text-muted-foreground"
                                                    }>
                                                        {u.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                                                    {u.last_login}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon">
                                                                <FiMoreVertical className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                            <DropdownMenuItem className="gap-2">
                                                                <FiEdit2 className="h-4 w-4" /> Edit Details
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem className="gap-2">
                                                                <FiMail className="h-4 w-4" /> Send Email
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem className="gap-2 text-destructive">
                                                                <FiTrash2 className="h-4 w-4" /> Deactivate
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={6} className="h-24 text-center">
                                                No users found.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
