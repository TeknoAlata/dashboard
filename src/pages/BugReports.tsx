import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Download, Plus, Bug, AlertTriangle, Clock, User, MoreVertical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";
import DashboardSectionHeader from "@/components/DashboardSectionHeader";

const bugReports = [
  {
    id: "BUG-2024-001",
    title: "Authentication timeout causing user logout",
    description: "Users are being logged out after 5 minutes of inactivity instead of the expected 30 minutes",
    severity: "Critical",
    status: "Open",
    priority: "High",
    assignee: "Sarah Chen",
    reporter: "Mike Johnson",
    created: "2024-01-15",
    updated: "2024-01-15",
    tags: ["authentication", "security", "session"],
  },
  {
    id: "BUG-2024-002", 
    title: "Payment gateway intermittent failures",
    description: "Payment processing fails randomly during peak hours, affecting customer transactions",
    severity: "High",
    status: "In Progress",
    priority: "High",
    assignee: "Alex Kim",
    reporter: "Lisa Wang",
    created: "2024-01-14",
    updated: "2024-01-15",
    tags: ["payment", "gateway", "integration"],
  },
  {
    id: "BUG-2024-003",
    title: "UI alignment issues on mobile devices",
    description: "Button layout breaks on iOS devices with screen size less than 375px width",
    severity: "Medium",
    status: "Open",
    priority: "Medium",
    assignee: "Emily Davis",
    reporter: "John Smith",
    created: "2024-01-13",
    updated: "2024-01-14",
    tags: ["ui", "mobile", "responsive"],
  },
  {
    id: "BUG-2024-004",
    title: "Slow loading times on dashboard",
    description: "Dashboard takes more than 3 seconds to load, impacting user experience",
    severity: "Low",
    status: "Resolved",
    priority: "Low",
    assignee: "David Wilson",
    reporter: "Emma Brown",
    created: "2024-01-10",
    updated: "2024-01-12",
    tags: ["performance", "dashboard", "optimization"],
  },
];

export default function BugReports() {
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case "Critical": return "status-critical";
      case "High": return "status-high";
      case "Medium": return "status-medium";
      case "Low": return "status-low";
      default: return "status-medium";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open": return "destructive";
      case "In Progress": return "default";
      case "Resolved": return "status-low";
      case "Closed": return "secondary";
      default: return "default";
    }
  };

  const handleAction = (action: string, bugId?: string) => {
    toast({
      title: "Bug Management Action",
      description: `${action}${bugId ? ` for ${bugId}` : ""} - Demo functionality active`,
    });
  };

  const filteredBugs = bugReports.filter(bug => {
    const matchesSearch = bug.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bug.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === "all" || bug.severity === severityFilter;
    const matchesStatus = statusFilter === "all" || bug.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6">
      <DashboardSectionHeader title="Bug Reports" subtitle="Manage and track all reported bugs across your applications" showBack />
      <div className="flex space-x-3 justify-end">
        <Button variant="outline" onClick={() => handleAction("Export CSV")}>
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
        <Button variant="gradient" onClick={() => handleAction("Create New Bug")}>
          <Plus className="w-4 h-4 mr-2" />
          New Bug Report
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by title or bug ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger className="w-full lg:w-40">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="Critical">Critical</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full lg:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Open">Open</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bug Reports Table */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bug className="w-5 h-5 text-primary" />
            <span>Bug Reports ({filteredBugs.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bug ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBugs.map((bug, index) => (
                  <motion.tr
                    key={bug.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="hover:bg-muted/30"
                  >
                    <TableCell className="font-mono text-sm">{bug.id}</TableCell>
                    <TableCell className="max-w-md">
                      <div>
                        <p className="font-medium">{bug.title}</p>
                        <p className="text-sm text-muted-foreground truncate">
                          {bug.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getSeverityVariant(bug.severity)}>
                        {bug.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(bug.status) as any}>
                        {bug.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{bug.assignee}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {bug.created}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleAction("View Details", bug.id)}>
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction("Assign Bug", bug.id)}>
                            Reassign
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction("Change Status", bug.id)}>
                            Change Status
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction("Add Comment", bug.id)}>
                            Add Comment
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}