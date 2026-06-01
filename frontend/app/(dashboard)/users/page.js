"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import * as party from "party-js";
import { cn } from "@/lib/utils";
import { playSound } from "@/lib/sounds";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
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
    FiMail,
} from "react-icons/fi";

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function UsersPage() {
    const { user: currentUser } = useAuthStore();
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");

    // Modal states
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    // Form states
    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        role: "student",
        credential_id: "",
        password: ""
    });

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await api.get("/users");
            setUsers(response.data);
        } catch (error) {
            console.error("Failed to fetch users", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
        // Play welcome sound on mount
        setTimeout(() => playSound("welcome"), 500);
    }, []);

    const filteredUsers = users.filter((u) => {
        const matchesSearch =
            u.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.credential_id?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRole = roleFilter === "all" || u.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const handleCreate = async () => {
        try {
            await api.post("/users", formData);
            playSound("create");
            // Trigger confetti
            party.confetti(document.body, {
                count: party.variation.range(40, 60),
                spread: party.variation.range(30, 50),
            });
            setCreateModalOpen(false);
            setFormData({ full_name: "", email: "", role: "student", credential_id: "", password: "" });
            fetchUsers();
        } catch (error) {
            console.error("Failed to create user", error);
        }
    };

    const handleEdit = async () => {
        try {
            await api.put(`/users/${selectedUser.id}`, formData);
            playSound("update");
            party.confetti(document.body, {
                count: party.variation.range(30, 40),
            });
            setEditModalOpen(false);
            setSelectedUser(null);
            fetchUsers();
        } catch (error) {
            console.error("Failed to update user", error);
        }
    };

    const handleDelete = async () => {
        try {
            await api.delete(`/users/${selectedUser.id}`);
            playSound("delete");
            setDeleteModalOpen(false);
            setSelectedUser(null);
            fetchUsers();
        } catch (error) {
            console.error("Failed to delete user", error);
        }
    };

    const openEditModal = (user) => {
        setSelectedUser(user);
        setFormData({
            full_name: user.full_name,
            email: user.email,
            role: user.role,
            credential_id: user.credential_id,
            password: ""
        });
        setEditModalOpen(true);
    };

    const openDeleteModal = (user) => {
        setSelectedUser(user);
        playSound("warning");
        setDeleteModalOpen(true);
    };

    if (currentUser?.role !== "admin") {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
                <Card className="max-w-md p-8">
                    <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
                    <p className="text-muted-foreground">You do not have administrative permissions to view this secure module.</p>
                </Card>
            </div>
        );
    }

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="space-y-8"
        >
            {/* Header */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        User Control Center
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Manage security credentials and role assignments
                    </p>
                </div>
                <Button
                    className="gap-2"
                    size="lg"
                    onClick={() => {
                        setFormData({ full_name: "", email: "", role: "student", credential_id: "", password: "" });
                        setCreateModalOpen(true);
                    }}
                >
                    <FiPlus className="h-5 w-5" />
                    Provision New User
                </Button>
            </motion.div>

            {/* Filters Bar */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Scan users by identity, email, or credentials..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-12 h-12 text-base"
                    />
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="h-12 px-6 gap-3 text-base">
                            <FiFilter className="h-5 w-5" />
                            Role: {roleFilter === "all" ? "All" : roleFilter.charAt(0).toUpperCase() + roleFilter.slice(1)}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>Filter Role</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => setRoleFilter("all")}>All Roles</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setRoleFilter("student")}>Students</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setRoleFilter("teacher")}>Teachers</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setRoleFilter("admin")}>Administrators</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </motion.div>

            {/* Main Content Table Card */}
            <motion.div variants={fadeInUp}>
                <Card className="shadow-sm">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="px-6 py-4 font-semibold">User Identity</TableHead>
                                    <TableHead className="px-6 py-4 font-semibold">Role</TableHead>
                                    <TableHead className="px-6 py-4 font-semibold">Department</TableHead>
                                    <TableHead className="px-6 py-4 font-semibold">Status</TableHead>
                                    <TableHead className="px-6 py-4 text-right font-semibold">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {loading ? (
                                    [...Array(6)].map((_, i) => (
                                        <TableRow key={i}>
                                            <TableCell className="px-6 py-4"><div className="h-10 w-48 bg-muted rounded-md animate-pulse" /></TableCell>
                                            <TableCell className="px-6 py-4"><div className="h-6 w-24 bg-muted rounded-full animate-pulse" /></TableCell>
                                            <TableCell className="px-6 py-4"><div className="h-6 w-32 bg-muted rounded-md animate-pulse" /></TableCell>
                                            <TableCell className="px-6 py-4"><div className="h-6 w-20 bg-muted rounded-full animate-pulse" /></TableCell>
                                            <TableCell className="px-6 py-4"><div className="h-8 w-8 bg-muted rounded-full ml-auto animate-pulse" /></TableCell>
                                        </TableRow>
                                    ))
                                ) : filteredUsers.length > 0 ? (
                                    filteredUsers.map((u) => (
                                        <TableRow key={u.id} className="group hover:bg-muted/50 transition-colors">
                                            <TableCell className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <Avatar className="h-10 w-10">
                                                        <AvatarImage src={u.avatar} />
                                                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                                            {u.full_name?.split(" ").map(n => n[0]).join("").substring(0, 2)}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <p className="font-medium text-base">{u.full_name}</p>
                                                        <p className="text-sm text-muted-foreground">{u.email}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="px-6 py-4">
                                                <Badge variant="outline" className="capitalize">
                                                    {u.role}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="px-6 py-4 text-sm text-muted-foreground">
                                                {u.department?.name || "Unassigned"}
                                            </TableCell>
                                            <TableCell className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className={cn("h-2 w-2 rounded-full", u.is_active ? "bg-green-500" : "bg-red-500")} />
                                                    <span className="text-sm font-medium">
                                                        {u.is_active ? "Active" : "Inactive"}
                                                    </span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="px-6 py-4 text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                                            <FiMoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem className="gap-2" onClick={() => openEditModal(u)}>
                                                            <FiEdit2 className="h-4 w-4" /> Edit Details
                                                        </DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem
                                                            className="gap-2 text-destructive focus:text-destructive"
                                                            onClick={() => openDeleteModal(u)}
                                                        >
                                                            <FiTrash2 className="h-4 w-4" /> Delete User
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-48 text-center">
                                            <div className="flex flex-col items-center justify-center text-muted-foreground">
                                                <FiUserCheck className="h-12 w-12 mb-4 opacity-20" />
                                                <p>No users found matching your criteria</p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </Card>
            </motion.div>

            {/* Create User Modal */}
            <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Provision New User</DialogTitle>
                        <DialogDescription>
                            Create a new user account with security credentials.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="create_full_name">Full Name</Label>
                            <Input
                                id="create_full_name"
                                value={formData.full_name}
                                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="create_email">Email</Label>
                            <Input
                                id="create_email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="john@example.com"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="create_credential_id">Credential ID</Label>
                            <Input
                                id="create_credential_id"
                                value={formData.credential_id}
                                onChange={(e) => setFormData({ ...formData, credential_id: e.target.value })}
                                placeholder="STU12345"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="create_password">Password</Label>
                            <Input
                                id="create_password"
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="••••••••"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="create_role">Role</Label>
                            <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                                <SelectTrigger id="create_role">
                                    <SelectValue placeholder="Select role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="student">Student</SelectItem>
                                    <SelectItem value="teacher">Teacher</SelectItem>
                                    <SelectItem value="admin">Administrator</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setCreateModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleCreate}>Create User</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Edit User Modal */}
            <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Edit User Details</DialogTitle>
                        <DialogDescription>
                            Update user information and credentials.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="edit_full_name">Full Name</Label>
                            <Input
                                id="edit_full_name"
                                value={formData.full_name}
                                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="edit_email">Email</Label>
                            <Input
                                id="edit_email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="edit_role">Role</Label>
                            <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                                <SelectTrigger id="edit_role">
                                    <SelectValue placeholder="Select role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="student">Student</SelectItem>
                                    <SelectItem value="teacher">Teacher</SelectItem>
                                    <SelectItem value="admin">Administrator</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setEditModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleEdit}>Save Changes</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Modal */}
            <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Delete User</DialogTitle>
                        <DialogDescription>
                            This action will permanently remove <strong>{selectedUser?.full_name}</strong> from the system.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <p className="text-sm text-muted-foreground">
                            All associated data will be deleted. This cannot be undone.
                        </p>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={handleDelete}>
                            Delete User
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </motion.div>
    );
}
