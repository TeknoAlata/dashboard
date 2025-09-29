import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, Bug, Clock, Brain, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { toast } from "@/hooks/use-toast";
import dashboardHero from "@/assets/dashboard-hero.jpg";

// Mock data for charts
const bugTrendData = [
  { month: "Jan", bugs: 45, resolved: 38 },
  { month: "Feb", bugs: 52, resolved: 49 },
  { month: "Mar", bugs: 48, resolved: 44 },
  { month: "Apr", bugs: 61, resolved: 55 },
  { month: "May", bugs: 55, resolved: 51 },
  { month: "Jun", bugs: 67, resolved: 59 },
];

const severityData = [
  { name: "Critical", value: 12, color: "hsl(var(--destructive))" },
  { name: "High", value: 28, color: "hsl(38 92% 50%)" },
  { name: "Medium", value: 45, color: "hsl(var(--primary))" },
  { name: "Low", value: 31, color: "hsl(var(--success))" },
];

const recentBugs = [
  {
    id: "BUG-2024-001",
    title: "Authentication timeout causing user logout",
    severity: "Critical",
    status: "Open",
    assignee: "Sarah Chen",
    created: "2 hours ago",
  },
  {
    id: "BUG-2024-002",
    title: "Payment gateway intermittent failures",
    severity: "High",
    status: "In Progress",
    assignee: "Mike Johnson",
    created: "4 hours ago",
  },
  {
    id: "BUG-2024-003",
    title: "UI alignment issues on mobile devices",
    severity: "Medium",
    status: "Open",
    assignee: "Emily Davis",
    created: "6 hours ago",
  },
  {
    id: "BUG-2024-004",
    title: "Slow loading times on dashboard",
    severity: "Low",
    status: "Resolved",
    assignee: "Alex Kim",
    created: "1 day ago",
  },
];

const aiInsights = [
  "Authentication system shows 300% increase in timeout errors - recommend session optimization",
  "Payment gateway errors correlate with high traffic periods - suggest load balancing improvements",
  "Mobile UI bugs cluster around specific device models - iOS 17.2+ compatibility issue detected",
];

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");

  const kpiCards = [
    {
      title: "Total Bugs Reported",
      value: "1,247",
      change: "+12%",
      changeType: "increase" as const,
      icon: Bug,
      description: "This month",
    },
    {
      title: "Critical Bugs Today",
      value: "3",
      change: "-25%",
      changeType: "decrease" as const,
      icon: AlertTriangle,
      description: "Last 24 hours",
    },
    {
      title: "Avg. Resolution Time",
      value: "4.2h",
      change: "-15%",
      changeType: "decrease" as const,
      icon: Clock,
      description: "This week",
    },
    {
      title: "AI Accuracy",
      value: "94.8%",
      change: "+2.1%",
      changeType: "increase" as const,
      icon: Brain,
      description: "Root cause detection",
    },
  ];

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "status-critical";
      case "High":
        return "status-high";
      case "Medium":
        return "status-medium";
      case "Low":
        return "status-low";
      default:
        return "status-medium";
    }
  };

  const handleQuickAction = (action: string, section?: string) => {
    const demoActions = {
      "AI Analysis": "🤖 AI Analysis started - Processing 1,247 bugs with machine learning algorithms",
      "View All Bugs": "📋 Loading comprehensive bug report with filters and sorting options",
      "Export Analytics": "📊 Generating CSV export with historical trend data and insights",
      "Connect Integration": "🔗 OAuth flow initiated - Demo integration setup in progress",
      "Generate Report": "📄 Creating executive summary report with severity breakdown",
      "Update Profile": "👤 Profile settings updated - Changes saved to demo account",
      "Manage API Keys": "🔑 API key management interface - Secure token generation demo",
      "Root Cause Analysis": "🔍 Deep-diving into bug patterns using AI classification models",
      "Assign Bug": "👨‍💻 Bug assignment notification sent to development team",
      "Mark Resolved": "✅ Bug status updated - Resolution time logged for analytics",
      "Priority Filter": "⚡ Filtering bugs by priority level - Critical issues highlighted",
      "Team Analytics": "📈 Loading team performance metrics and resolution statistics"
    };
    
    toast({
      title: section ? `${section} Demo` : "Demo Action",
      description: demoActions[action] || `${action} feature - Interactive demo functionality`,
    });
  };

  return (
    <>
      {/* Hero Section */}
  <div className="relative min-h-[9rem] sm:h-44 md:h-56 lg:h-64 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${dashboardHero})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
          <div className="relative z-10 h-full flex items-center px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-full sm:max-w-2xl py-6"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold gradient-text mb-2 leading-tight sm:leading-snug">
                Intelligent Bug Detection
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4">
                AI-powered analysis helps you identify, prioritize, and resolve bugs 3x faster
              </p>
              <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0">
                <Button variant="hero" className="w-full sm:w-auto" onClick={() => handleQuickAction("AI Analysis", "Overview")}>
                  <Zap className="w-4 h-4 mr-2" />
                  Run AI Analysis
                </Button>
                <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleQuickAction("Root Cause Analysis", "Overview")}>
                  <Brain className="w-4 h-4 mr-2" />
                  Deep Analysis
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {kpiCards.map((kpi, index) => (
              <motion.div
                key={kpi.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass-card-hover">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">
                          {kpi.title}
                        </p>
                        <p className="text-2xl sm:text-3xl font-bold text-foreground">
                          {kpi.value}
                        </p>
                        <div className="flex items-center space-x-2">
                          <Badge
                            variant={kpi.changeType === "increase" ? "destructive" : "default"}
                            className={kpi.changeType === "increase" ? "status-high" : "status-low"}
                          >
                            {kpi.change}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {kpi.description}
                          </span>
                        </div>
                      </div>
                      <div className="p-2 sm:p-3 bg-primary/10 rounded-xl">
                        <kpi.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Bug Trends Chart */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span>Bug Volume Trends</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    bugs: { label: "Reported", color: "hsl(var(--primary))" },
                    resolved: { label: "Resolved", color: "hsl(var(--success))" },
                  }}
                  className="h-40 sm:h-48 md:h-64"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={bugTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="bugs"
                        stackId="1"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary)/0.3)"
                      />
                      <Area
                        type="monotone"
                        dataKey="resolved"
                        stackId="1"
                        stroke="hsl(var(--success))"
                        fill="hsl(var(--success)/0.3)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Severity Distribution */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-primary" />
                  <span>Bug Severity Distribution</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    critical: { label: "Critical", color: "hsl(var(--destructive))" },
                    high: { label: "High", color: "hsl(38 92% 50%)" },
                    medium: { label: "Medium", color: "hsl(var(--primary))" },
                    low: { label: "Low", color: "hsl(var(--success))" },
                  }}
                  className="h-40 sm:h-48 md:h-64"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={severityData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {severityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Bug Reports */}
            <div className="lg:col-span-2">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="flex items-center space-x-2 min-w-0">
                      <Bug className="w-5 h-5 text-primary" />
                      <span className="whitespace-normal break-words text-base sm:text-lg">Recent Bug Reports</span>
                    </div>
                    <div className="flex w-full sm:w-auto flex-col sm:flex-row sm:space-x-2 space-y-2 sm:space-y-0">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full sm:w-auto"
                        onClick={() => handleQuickAction("View All Bugs", "Bug Reports")}
                      >
                        View All
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full sm:w-auto"
                        onClick={() => handleQuickAction("Export Analytics", "Bug Reports")}
                      >
                        Export
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentBugs.map((bug, index) => (
                      <motion.div
                        key={bug.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors duration-300"
                      >
                        <div className="flex-1 min-w-0 mb-3 sm:mb-0">
                          <div className="flex items-center space-x-3 mb-1">
                            <span className="text-sm font-mono text-muted-foreground">
                              {bug.id}
                            </span>
                            <Badge className={getSeverityVariant(bug.severity)}>
                              {bug.severity}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-foreground mb-1 whitespace-normal break-words">
                            {bug.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                            <span className="whitespace-nowrap">Assigned to {bug.assignee}</span>
                            <span className="hidden sm:inline">•</span>
                            <span className="whitespace-nowrap">{bug.created}</span>
                          </div>
                        </div>
                        <div className="flex w-full sm:w-auto flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 mt-2 sm:mt-0">
                          <Badge
                            variant={bug.status === "Resolved" ? "default" : "outline"}
                            className={bug.status === "Resolved" ? "status-low" : ""}
                          >
                            {bug.status}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleQuickAction(bug.status === "Resolved" ? "View Details" : "Assign Bug", "Bug Management")}
                          >
                            {bug.status === "Resolved" ? "Details" : "Assign"}
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Insights */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5 text-primary" />
                  <span>AI Insights</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                    <h4 className="font-medium text-primary text-sm mb-2">
                      🎯 Top 3 Root Causes Today
                    </h4>
                  </div>
                  
                  {aiInsights.map((insight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="p-3 bg-muted/30 rounded-lg border border-border/30"
                    >
                      <p className="text-sm text-foreground leading-relaxed">
                        {insight}
                      </p>
                    </motion.div>
                  ))}

                  <div className="space-y-2">
                    <Button
                      variant="gradient"
                      size="sm"
                      className="w-full"
                      onClick={() => handleQuickAction("AI Analysis", "AI Insights")}
                    >
                      <Brain className="w-4 h-4 mr-2" />
                      Generate Full Analysis
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => handleQuickAction("Team Analytics", "AI Insights")}
                    >
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Team Performance
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
    </>
  );
}