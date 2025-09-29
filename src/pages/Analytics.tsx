import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, BarChart3, PieChart, Activity, Download, Calendar, Users, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { toast } from "@/hooks/use-toast";
import DashboardSectionHeader from "@/components/DashboardSectionHeader";

const monthlyData = [
  { month: "Jan", bugs: 45, resolved: 38, critical: 8, high: 15, medium: 18, low: 4 },
  { month: "Feb", bugs: 52, resolved: 49, critical: 12, high: 18, medium: 16, low: 6 },
  { month: "Mar", bugs: 48, resolved: 44, critical: 9, high: 16, medium: 17, low: 6 },
  { month: "Apr", bugs: 61, resolved: 55, critical: 14, high: 22, medium: 19, low: 6 },
  { month: "May", bugs: 55, resolved: 51, critical: 11, high: 19, medium: 18, low: 7 },
  { month: "Jun", bugs: 67, resolved: 59, critical: 15, high: 25, medium: 20, low: 7 },
];

const categoryData = [
  { name: "UI/UX Issues", value: 28, color: "hsl(var(--primary))" },
  { name: "API Errors", value: 22, color: "hsl(var(--secondary))" },
  { name: "Database Issues", value: 18, color: "hsl(38 92% 50%)" },
  { name: "Performance", value: 16, color: "hsl(var(--success))" },
  { name: "Security", value: 10, color: "hsl(var(--destructive))" },
  { name: "Integration", value: 6, color: "hsl(268 76% 60%)" },
];

const teamPerformance = [
  { member: "Sarah Chen", resolved: 23, avg_time: "4.2h", efficiency: 92 },
  { member: "Alex Kim", resolved: 19, avg_time: "5.1h", efficiency: 88 },
  { member: "Emily Davis", resolved: 17, avg_time: "3.8h", efficiency: 95 },
  { member: "David Wilson", resolved: 15, avg_time: "6.2h", efficiency: 82 },
  { member: "Mike Johnson", resolved: 12, avg_time: "4.9h", efficiency: 85 },
];

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("6months");

  const handleExport = (type: string) => {
    toast({
      title: "Analytics Export",
      description: `Generating ${type} report with comprehensive analytics data`,
    });
  };

  const analyticsCards = [
    {
      title: "Total Bug Resolution Rate",
      value: "87.3%",
      change: "+2.4%",
      trend: "up",
      icon: Target,
      description: "Last 30 days",
    },
    {
      title: "Average Resolution Time",
      value: "4.8h",
      change: "-0.7h",
      trend: "down",
      icon: Activity,
      description: "This month",
    },
    {
      title: "Team Productivity",
      value: "94.2%",
      change: "+5.1%",
      trend: "up",
      icon: Users,
      description: "Efficiency score",
    },
    {
      title: "Critical Bug Response",
      value: "12min",
      change: "-3min",
      trend: "down",
      icon: TrendingUp,
      description: "Average response time",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <DashboardSectionHeader title="Analytics Dashboard" subtitle="Comprehensive insights into bug patterns, team performance, and resolution trends" showBack />
      <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0 items-end sm:items-center justify-end">
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1month">Last Month</SelectItem>
            <SelectItem value="3months">Last 3 Months</SelectItem>
            <SelectItem value="6months">Last 6 Months</SelectItem>
            <SelectItem value="1year">Last Year</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleExport("PDF")}>
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* KPI Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="glass-card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      {card.title}
                    </p>
                    <p className="text-2xl sm:text-3xl font-bold text-foreground">
                      {card.value}
                    </p>
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm font-medium ${
                        card.trend === "up" ? "text-success" : "text-primary"
                      }`}>
                        {card.change}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {card.description}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <card.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bug Volume Trends */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>Bug Volume & Resolution Trends</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                bugs: { label: "Reported", color: "hsl(var(--primary))" },
                resolved: { label: "Resolved", color: "hsl(var(--success))" },
              }}
              className="h-48 sm:h-56 md:h-64 lg:h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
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

        {/* Bug Categories */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PieChart className="w-5 h-5 text-primary" />
              <span>Bug Categories Distribution</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                uiux: { label: "UI/UX", color: "hsl(var(--primary))" },
                api: { label: "API", color: "hsl(var(--secondary))" },
                database: { label: "Database", color: "hsl(38 92% 50%)" },
                performance: { label: "Performance", color: "hsl(var(--success))" },
                security: { label: "Security", color: "hsl(var(--destructive))" },
                integration: { label: "Integration", color: "hsl(268 76% 60%)" },
              }}
              className="h-48 sm:h-56 md:h-64 lg:h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                </RechartsPieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Severity Trends */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            <span>Bug Severity Trends</span>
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
            className="h-48 sm:h-56 md:h-64 lg:h-80"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="critical" fill="hsl(var(--destructive))" />
                <Bar dataKey="high" fill="hsl(38 92% 50%)" />
                <Bar dataKey="medium" fill="hsl(var(--primary))" />
                <Bar dataKey="low" fill="hsl(var(--success))" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Team Performance */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-primary" />
            <span>Team Performance Metrics</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {teamPerformance.map((member, index) => (
              <motion.div
                key={member.member}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors gap-3"
              >
                <div className="flex items-center space-x-4 w-full">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">
                      {member.member.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{member.member}</p>
                    <p className="text-sm text-muted-foreground">
                      {member.resolved} bugs resolved
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm w-full sm:w-auto justify-between">
                  <div className="text-center">
                    <p className="text-muted-foreground">Avg. Time</p>
                    <p className="font-semibold">{member.avg_time}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Efficiency</p>
                    <p className="font-semibold text-success">{member.efficiency}%</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}