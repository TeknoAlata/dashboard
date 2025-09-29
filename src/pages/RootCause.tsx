import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Zap, Search, Filter, AlertCircle, CheckCircle, Clock, TrendingUp, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import DashboardSectionHeader from "@/components/DashboardSectionHeader";

const rootCauseAnalysis = [
  {
    id: "RC-001",
    category: "Authentication",
    issue: "Session timeout configuration",
    confidence: 94,
    impact: "High",
    frequency: 23,
    description: "JWT token expiration time is set to 5 minutes instead of 30 minutes in production config",
    recommendation: "Update JWT_EXPIRES_IN environment variable to 30m in production deployment",
    affectedBugs: ["BUG-2024-001", "BUG-2024-008", "BUG-2024-015"],
    status: "Active",
    aiInsight: "Pattern analysis shows 300% increase in timeout-related issues after last deployment",
  },
  {
    id: "RC-002", 
    category: "Performance",
    issue: "Database query optimization",
    confidence: 87,
    impact: "Medium",
    frequency: 18,
    description: "Complex JOIN queries without proper indexing causing slow response times",
    recommendation: "Add composite indexes on user_id and created_at columns for reports table",
    affectedBugs: ["BUG-2024-004", "BUG-2024-011", "BUG-2024-019"],
    status: "In Progress",
    aiInsight: "Query execution times correlate with peak traffic hours, suggesting index optimization needed",
  },
  {
    id: "RC-003",
    category: "Integration",
    issue: "Payment gateway rate limiting",
    confidence: 91,
    impact: "High", 
    frequency: 15,
    description: "Payment API calls exceed rate limits during high-traffic periods",
    recommendation: "Implement exponential backoff and request queuing for payment processing",
    affectedBugs: ["BUG-2024-002", "BUG-2024-007", "BUG-2024-012"],
    status: "Active",
    aiInsight: "Error patterns match payment provider's documented rate limit responses (429 status codes)",
  },
  {
    id: "RC-004",
    category: "UI/UX",
    issue: "Mobile viewport compatibility",
    confidence: 83,
    impact: "Medium",
    frequency: 12,
    description: "CSS flexbox layout breaks on specific iOS Safari versions",
    recommendation: "Add webkit-specific CSS prefixes and fallback layouts for Safari compatibility",
    affectedBugs: ["BUG-2024-003", "BUG-2024-009", "BUG-2024-016"],
    status: "Resolved",
    aiInsight: "User agent analysis reveals iOS 17.2+ devices consistently affected by layout issues",
  },
];

const aiInsights = [
  {
    title: "Critical Pattern Detected",
    description: "Authentication-related bugs increased by 300% after last deployment",
    severity: "critical",
    action: "Immediate config review needed",
  },
  {
    title: "Performance Correlation",
    description: "Database query performance directly correlates with user session duration",
    severity: "medium", 
    action: "Consider query optimization",
  },
  {
    title: "Integration Stability",
    description: "Third-party API failures cluster around peak traffic times",
    severity: "high",
    action: "Implement retry mechanisms",
  },
];

export default function RootCause() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "High": return "status-critical";
      case "Medium": return "status-medium";
      case "Low": return "status-low";
      default: return "status-medium";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "destructive";
      case "In Progress": return "default";
      case "Resolved": return "status-low";
      default: return "default";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical": return AlertCircle;
      case "high": return AlertCircle;
      case "medium": return Clock;
      default: return CheckCircle;
    }
  };

  const handleAction = (action: string, id?: string) => {
    toast({
      title: "Root Cause Analysis",
      description: `${action}${id ? ` for ${id}` : ""} - AI-powered analysis in progress`,
    });
  };

  const filteredAnalysis = rootCauseAnalysis.filter(item => {
    const matchesSearch = item.issue.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6">
      <DashboardSectionHeader title="Root Cause Analysis" subtitle="AI-powered analysis to identify and resolve underlying bug patterns" showBack />
      <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0 items-end sm:items-center justify-end">
        <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleAction("Generate Report")}>
          <Target className="w-4 h-4 mr-2" />
          Generate Report
        </Button>
        <Button variant="gradient" className="w-full sm:w-auto" onClick={() => handleAction("Run Full Analysis")}>
          <Brain className="w-4 h-4 mr-2" />
          Run AI Analysis
        </Button>
      </div>

      {/* AI Insights Panel */}
      <Card className="glass-card border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-primary" />
            <span>AI-Generated Insights</span>
            <Badge className="status-medium">Real-time</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {aiInsights.map((insight, index) => {
              const IconComponent = getSeverityIcon(insight.severity);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="p-4 bg-muted/20 rounded-lg border border-border/30 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-start space-x-3">
                    <IconComponent className={`w-5 h-5 mt-1 ${
                      insight.severity === 'critical' ? 'text-destructive' :
                      insight.severity === 'high' ? 'text-warning' : 'text-primary'
                    }`} />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-2">{insight.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{insight.description}</p>
                      <p className="text-xs text-primary font-medium">{insight.action}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
  <Card className="glass-card">
  <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search root causes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full lg:w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Authentication">Authentication</SelectItem>
                <SelectItem value="Performance">Performance</SelectItem>
                <SelectItem value="Integration">Integration</SelectItem>
                <SelectItem value="UI/UX">UI/UX</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full lg:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Root Cause Analysis Results */}
      <div className="space-y-4">
        {filteredAnalysis.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="glass-card-hover">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-4 gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="font-mono text-sm text-muted-foreground">{item.id}</span>
                      <Badge variant="outline">{item.category}</Badge>
                      <Badge className={getImpactColor(item.impact)}>
                        {item.impact} Impact
                      </Badge>
                      <Badge variant={getStatusColor(item.status) as any}>
                        {item.status}
                      </Badge>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 truncate">{item.issue}</h3>
                    <p className="text-muted-foreground mb-3">{item.description}</p>
                  </div>
                  <div className="w-full lg:w-auto text-right flex-shrink-0">
                    <div className="text-2xl font-bold text-primary mb-1">{item.confidence}%</div>
                    <div className="text-xs text-muted-foreground">Confidence</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* AI Confidence Bar */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>AI Confidence Level</span>
                      <span>{item.confidence}%</span>
                    </div>
                    <Progress value={item.confidence} className="h-2" />
                  </div>

                  {/* Recommendation */}
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                    <h4 className="font-medium text-primary mb-2">💡 Recommended Solution</h4>
                    <p className="text-sm">{item.recommendation}</p>
                  </div>

                  {/* AI Insight */}
                  <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
                    <h4 className="font-medium text-secondary mb-2">🤖 AI Analysis</h4>
                    <p className="text-sm">{item.aiInsight}</p>
                  </div>

                  {/* Affected Bugs & Actions */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-4 border-t border-border/30 gap-3">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                      <div className="text-sm">
                        <span className="text-muted-foreground">Frequency: </span>
                        <span className="font-semibold">{item.frequency} occurrences</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Affected: </span>
                        <span className="font-semibold">{item.affectedBugs.length} bugs</span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row w-full sm:w-auto space-y-2 sm:space-y-0 sm:space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full sm:w-auto"
                        onClick={() => handleAction("View Affected Bugs", item.id)}
                      >
                        View Bugs
                      </Button>
                      <Button 
                        variant="default" 
                        size="sm"
                        className="w-full sm:w-auto"
                        onClick={() => handleAction("Apply Solution", item.id)}
                      >
                        Apply Fix
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}