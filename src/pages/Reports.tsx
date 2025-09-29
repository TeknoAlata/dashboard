import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Calendar, Filter, Eye, Share, BarChart3, PieChart, TrendingUp, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import DashboardSectionHeader from "@/components/DashboardSectionHeader";

const reportTemplates = [
  {
    id: "executive-summary",
    name: "Executive Summary",
    description: "High-level overview of bug metrics and trends for leadership",
    icon: TrendingUp,
    category: "Executive",
    frequency: "Monthly",
    lastGenerated: "2024-01-10",
    features: ["KPI overview", "Trend analysis", "Risk assessment", "Recommendations"],
    format: ["PDF", "PowerPoint"]
  },
  {
    id: "team-performance",
    name: "Team Performance Report",
    description: "Detailed analysis of individual and team bug resolution metrics",
    icon: Users,
    category: "Management",
    frequency: "Weekly",
    lastGenerated: "2024-01-14",
    features: ["Individual metrics", "Team comparison", "Efficiency tracking", "Workload analysis"],
    format: ["PDF", "Excel"]
  },
  {
    id: "bug-analysis",
    name: "Bug Analysis Dashboard",
    description: "Comprehensive breakdown of bug categories, severity, and patterns",
    icon: BarChart3,
    category: "Technical",
    frequency: "Daily",
    lastGenerated: "2024-01-15",
    features: ["Category breakdown", "Severity distribution", "Root cause analysis", "Pattern detection"],
    format: ["PDF", "Interactive"]
  },
  {
    id: "quality-metrics",
    name: "Quality Metrics Report",
    description: "Software quality indicators and improvement recommendations",
    icon: PieChart,
    category: "Quality",
    frequency: "Bi-weekly",
    lastGenerated: "2024-01-12",
    features: ["Quality scores", "Defect density", "Test coverage", "Release readiness"],
    format: ["PDF", "Word"]
  }
];

const recentReports = [
  {
    id: "RPT-001",
    name: "January Executive Summary",
    type: "Executive Summary",
    generated: "2024-01-15 09:30",
    size: "2.4 MB",
    format: "PDF",
    status: "Ready",
    downloads: 12
  },
  {
    id: "RPT-002", 
    name: "Weekly Team Performance - Week 2",
    type: "Team Performance Report",
    generated: "2024-01-14 16:45",
    size: "1.8 MB", 
    format: "Excel",
    status: "Ready",
    downloads: 8
  },
  {
    id: "RPT-003",
    name: "Daily Bug Analysis - Jan 15",
    type: "Bug Analysis Dashboard",
    generated: "2024-01-15 08:00",
    size: "3.2 MB",
    format: "Interactive",
    status: "Ready",
    downloads: 25
  },
  {
    id: "RPT-004",
    name: "Quality Metrics - Sprint 12",
    type: "Quality Metrics Report", 
    generated: "2024-01-12 14:20",
    size: "1.5 MB",
    format: "PDF",
    status: "Generating",
    downloads: 0
  }
];

const scheduledReports = [
  {
    id: "SCH-001",
    template: "Executive Summary",
    frequency: "Monthly",
    nextRun: "2024-02-01 09:00",
    recipients: ["ceo@company.com", "cto@company.com"],
    status: "Active"
  },
  {
    id: "SCH-002",
    template: "Team Performance Report", 
    frequency: "Weekly",
    nextRun: "2024-01-22 16:00",
    recipients: ["manager@company.com", "lead@company.com"],
    status: "Active"
  }
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState("templates");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [dateRange, setDateRange] = useState("last30days");

  const handleReportAction = (action: string, item?: string) => {
    const actionMessages = {
      "Generate Now": `📊 Generating ${item} report with current data - Demo report creation`,
      "Download": `⬇️ Downloading ${item} - Demo file download initiated`,
      "Preview": `👀 Opening ${item} preview - Demo report visualization`,
      "Schedule": `⏰ Setting up automated scheduling for ${item} - Demo scheduler`,
      "Share": `📤 Sharing ${item} with team members - Demo sharing functionality`,
      "Customize": `⚙️ Opening ${item} customization panel - Demo template editor`,
      "Delete": `🗑️ Removing ${item} from reports - Demo deletion process`
    };

    toast({
      title: "Report Management",
      description: actionMessages[action] || `${action} ${item ? `for ${item}` : ""} - Demo functionality`,
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Ready":
        return <Badge className="status-low">Ready</Badge>;
      case "Generating":
        return <Badge className="status-medium">Generating</Badge>;
      case "Failed":
        return <Badge className="status-critical">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <DashboardSectionHeader title="Reports & Analytics" subtitle="Generate comprehensive reports and schedule automated analytics delivery" showBack />
      <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0 items-end sm:items-center justify-end">
        <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleReportAction("Schedule", "Custom Report")}>
          <Calendar className="w-4 h-4 mr-2" />
          Schedule Report
        </Button>
        <Button variant="gradient" className="w-full sm:w-auto" onClick={() => handleReportAction("Generate Now", "Custom Report")}>
          <FileText className="w-4 h-4 mr-2" />
          Generate Report
        </Button>
      </div>

      {/* Report Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <Card className="glass-card">
          <CardContent className="p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">47</div>
            <div className="text-sm text-muted-foreground">Reports Generated</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-success mb-2">152</div>
            <div className="text-sm text-muted-foreground">Total Downloads</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-warning mb-2">8</div>
            <div className="text-sm text-muted-foreground">Scheduled Reports</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-secondary mb-2">23</div>
            <div className="text-sm text-muted-foreground">Shared Reports</div>
          </CardContent>
        </Card>
      </div>

      {/* Report Tabs */}
      <div className="flex flex-wrap gap-2 bg-muted/20 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === "templates" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("templates")}
        >
          Templates
        </Button>
        <Button
          variant={activeTab === "recent" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("recent")}
        >
          Recent Reports
        </Button>
        <Button
          variant={activeTab === "scheduled" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("scheduled")}
        >
          Scheduled
        </Button>
        <Button
          variant={activeTab === "generator" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("generator")}
        >
          Report Generator
        </Button>
      </div>

      {/* Report Templates */}
      {activeTab === "templates" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {reportTemplates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="glass-card-hover">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <template.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline">{template.category}</Badge>
                          <Badge variant="secondary">{template.frequency}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  <p className="text-muted-foreground mb-4">{template.description}</p>
                  
                  <div className="mb-4">
                    <Label className="text-sm font-medium mb-2 block">Features</Label>
                    <div className="flex flex-wrap gap-2">
                      {template.features.map((feature) => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <Label className="text-sm font-medium mb-2 block">Available Formats</Label>
                    <div className="flex flex-wrap gap-2">
                      {template.format.map((format) => (
                        <Badge key={format} className="status-medium text-xs">
                          {format}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="text-sm text-muted-foreground mb-4">
                    Last generated: {template.lastGenerated}
                  </div>

                  <Separator className="my-4" />

                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    <Button 
                      variant="default" 
                      size="sm"
                      className="w-full sm:w-auto"
                      onClick={() => handleReportAction("Generate Now", template.name)}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Generate
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full sm:w-auto"
                      onClick={() => handleReportAction("Customize", template.name)}
                    >
                      Customize
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="w-full sm:w-auto"
                      onClick={() => handleReportAction("Schedule", template.name)}
                    >
                      <Calendar className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Recent Reports */}
      {activeTab === "recent" && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-primary" />
              <span>Recent Reports</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReports.map((report, index) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors gap-3"
                >
                  <div className="flex items-center space-x-4 w-full sm:w-auto">
                    <FileText className="w-6 h-6 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{report.name}</p>
                      <p className="text-sm text-muted-foreground">{report.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 w-full sm:w-auto justify-between">
                    <div className="text-right text-sm">
                      <p>{report.generated}</p>
                      <p className="text-muted-foreground">{report.size} • {report.format}</p>
                    </div>
                    {getStatusBadge(report.status)}
                    <div className="flex space-x-1">
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleReportAction("Preview", report.name)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleReportAction("Download", report.name)}
                        disabled={report.status !== "Ready"}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleReportAction("Share", report.name)}
                      >
                        <Share className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Scheduled Reports */}
      {activeTab === "scheduled" && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Scheduled Reports</span>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleReportAction("Schedule", "New Report")}
              >
                Add Schedule
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduledReports.map((schedule, index) => (
                <motion.div
                  key={schedule.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 gap-3">
                    <div>
                      <h4 className="font-medium">{schedule.template}</h4>
                      <p className="text-sm text-muted-foreground">{schedule.frequency}</p>
                    </div>
                    {getStatusBadge(schedule.status)}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label className="text-muted-foreground">Next Run</Label>
                      <p className="font-medium">{schedule.nextRun}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Recipients</Label>
                      <p className="font-medium">{schedule.recipients.length} recipients</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 mt-4">
                    <Button variant="outline" size="sm" className="w-full sm:w-auto">Edit</Button>
                    <Button variant="ghost" size="sm" className="w-full sm:w-auto">Pause</Button>
                    <Button variant="ghost" size="sm" className="w-full sm:w-auto" onClick={() => handleReportAction("Delete", schedule.template)}>
                      Delete
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Report Generator */}
      {activeTab === "generator" && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              <span>Custom Report Generator</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="report-name">Report Name</Label>
                  <Input id="report-name" placeholder="Enter report name..." />
                </div>
                <div>
                  <Label htmlFor="report-type">Report Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="executive">Executive Summary</SelectItem>
                      <SelectItem value="technical">Technical Analysis</SelectItem>
                      <SelectItem value="performance">Performance Report</SelectItem>
                      <SelectItem value="custom">Custom Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="date-range">Date Range</Label>
                  <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="last7days">Last 7 days</SelectItem>
                      <SelectItem value="last30days">Last 30 days</SelectItem>
                      <SelectItem value="last3months">Last 3 months</SelectItem>
                      <SelectItem value="last6months">Last 6 months</SelectItem>
                      <SelectItem value="custom">Custom range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label>Include Sections</Label>
                  <div className="space-y-2 mt-2">
                    {["Executive Summary", "Bug Statistics", "Team Performance", "Trend Analysis", "Recommendations"].map((section) => (
                      <div key={section} className="flex items-center space-x-2">
                        <input type="checkbox" id={section} className="rounded" defaultChecked />
                        <Label htmlFor={section} className="text-sm">{section}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <Label htmlFor="format">Export Format</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="powerpoint">PowerPoint</SelectItem>
                      <SelectItem value="html">HTML</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 mt-6">
              <Button variant="outline" className="w-full sm:w-auto">Save Template</Button>
              <Button 
                variant="gradient"
                className="w-full sm:w-auto"
                onClick={() => handleReportAction("Generate Now", "Custom Report")}
              >
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}