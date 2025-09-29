import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Plus, Settings, CheckCircle, AlertTriangle, ExternalLink, Github, GitBranch, Trello, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import DashboardSectionHeader from "@/components/DashboardSectionHeader";

const integrationData = [
  {
    id: "jira",
    name: "Jira",
    description: "Sync bugs with Jira tickets for seamless project management",
    icon: "🔷",
    status: "connected",
    lastSync: "2 minutes ago",
    features: ["Two-way sync", "Custom fields", "Webhooks", "Bulk import"],
    config: {
      url: "https://company.atlassian.net",
      project: "PROJ",
      username: "admin@company.com"
    }
  },
  {
    id: "github",
    name: "GitHub",
    description: "Link bugs to GitHub issues and pull requests automatically",
    icon: "⚡",
    status: "connected", 
    lastSync: "5 minutes ago",
    features: ["Issue linking", "PR tracking", "Branch detection", "Auto-close"],
    config: {
      repo: "company/main-app",
      owner: "company",
      token: "ghp_****"
    }
  },
  {
    id: "gitlab",
    name: "GitLab",
    description: "Integrate with GitLab for comprehensive DevOps workflow",
    icon: "🦊",
    status: "available",
    lastSync: null,
    features: ["Merge requests", "CI/CD tracking", "Issue boards", "Wiki sync"],
    config: {}
  },
  {
    id: "slack",
    name: "Slack",
    description: "Get real-time notifications for critical bugs in Slack channels",
    icon: "💬",
    status: "connected",
    lastSync: "1 minute ago", 
    features: ["Channel notifications", "Direct messages", "Custom alerts", "Thread updates"],
    config: {
      channel: "#bug-alerts",
      webhook: "https://hooks.slack.com/***"
    }
  },
  {
    id: "trello",
    name: "Trello",
    description: "Create and manage bug cards in Trello boards",
    icon: "📋",
    status: "available",
    lastSync: null,
    features: ["Board sync", "Card creation", "Label mapping", "Due dates"],
    config: {}
  },
  {
    id: "discord",
    name: "Discord",
    description: "Send bug notifications to Discord servers and channels",
    icon: "🎮",
    status: "available",
    lastSync: null,
    features: ["Server notifications", "Embed messages", "Role mentions", "Custom webhooks"],
    config: {}
  }
];

const webhookLogs = [
  {
    id: "wh-001",
    integration: "Jira",
    event: "bug.created",
    status: "success",
    timestamp: "2024-01-15 14:30:22",
    message: "Bug BUG-2024-001 synced to PROJ-123"
  },
  {
    id: "wh-002", 
    integration: "GitHub",
    event: "issue.linked",
    status: "success", 
    timestamp: "2024-01-15 14:28:15",
    message: "Linked to issue #456 in company/main-app"
  },
  {
    id: "wh-003",
    integration: "Slack",
    event: "notification.sent",
    status: "failed",
    timestamp: "2024-01-15 14:25:08",
    message: "Failed to send to #bug-alerts - invalid webhook"
  }
];

export default function Integrations() {
  const [activeTab, setActiveTab] = useState("connected");
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "connected":
        return (
          <Badge className="status-low">
            <CheckCircle className="w-3 h-3 mr-1" />Connected
          </Badge>
        );
      case "error":
        return (
          <Badge className="status-critical">
            <AlertTriangle className="w-3 h-3 mr-1" />Error
          </Badge>
        );
      default:
        return <Badge variant="outline">Available</Badge>;
    }
  };

  const connectedIntegrations = integrationData.filter(i => i.status === "connected");
  const availableIntegrations = integrationData.filter(i => i.status !== "connected");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <DashboardSectionHeader title="Integrations" subtitle="Connect with your favorite tools to streamline bug management workflows" showBack />
      <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0 items-end sm:items-center justify-end">
        <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleIntegrationAction("View Logs", "All") }>
          <ExternalLink className="w-4 h-4 mr-2" />
          Activity Logs
        </Button>
        <Button variant="gradient" className="w-full sm:w-auto" onClick={() => handleIntegrationAction("Add Custom", "Webhook") }>
          <Plus className="w-4 h-4 mr-2" />
          Custom Integration
        </Button>
      </div>
      {/* Integration Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <Card className="glass-card">
          <CardContent className="p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">
              {connectedIntegrations.length}
            </div>
            <div className="text-sm text-muted-foreground">Active Integrations</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-success mb-2">1,247</div>
            <div className="text-sm text-muted-foreground">Synced Records</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-warning mb-2">23</div>
            <div className="text-sm text-muted-foreground">Webhooks Today</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-6 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-secondary mb-2">98.5%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </CardContent>
        </Card>
      </div>

  {/* Integration Tabs */}
  <div className="flex flex-wrap gap-2 bg-muted/20 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === "connected" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("connected")}
        >
          Connected ({connectedIntegrations.length})
        </Button>
        <Button
          variant={activeTab === "available" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("available")}
        >
          Available ({availableIntegrations.length})
        </Button>
        <Button
          variant={activeTab === "webhooks" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("webhooks")}
        >
          Webhook Logs
        </Button>
      </div>

      {/* Connected Integrations */}
      {activeTab === "connected" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {connectedIntegrations.map((integration, index) => (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="glass-card-hover">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{integration.icon}</div>
                      <div>
                        <CardTitle className="text-lg">{integration.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Last sync: {integration.lastSync}
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(integration.status)}
                  </div>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  <p className="text-muted-foreground mb-4">{integration.description}</p>
                  
                  {/* Features */}
                  <div className="mb-4">
                    <Label className="text-sm font-medium mb-2 block">Features</Label>
                    <div className="flex flex-wrap gap-2">
                      {integration.features.map((feature) => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Configuration */}
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Configuration</Label>
                    {Object.entries(integration.config).map(([key, value]) => (
                      <div key={key} className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-sm gap-2">
                        <span className="text-muted-foreground capitalize">{key}:</span>
                        <span className="font-mono text-xs bg-muted/50 px-2 py-1 rounded">
                          {typeof value === 'string' && value.includes('***') ? value : value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row w-full sm:w-auto space-y-2 sm:space-y-0 sm:space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full sm:w-auto"
                      onClick={() => handleIntegrationAction("Configure", integration.name)}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Configure
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full sm:w-auto"
                      onClick={() => handleIntegrationAction("Sync Now", integration.name)}
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Sync Now
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="w-full sm:w-auto"
                      onClick={() => handleIntegrationAction("Disconnect", integration.name)}
                    >
                      Disconnect
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Available Integrations */}
      {activeTab === "available" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {availableIntegrations.map((integration, index) => (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="glass-card-hover">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{integration.icon}</div>
                    <div>
                      <CardTitle className="text-lg">{integration.name}</CardTitle>
                      {getStatusBadge(integration.status)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{integration.description}</p>
                  
                  <div className="mb-4">
                    <Label className="text-sm font-medium mb-2 block">Features</Label>
                    <div className="flex flex-wrap gap-2">
                      {integration.features.map((feature) => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className="w-full neon-glow-hover" 
                    onClick={() => handleIntegrationAction("Connect", integration.name)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Connect {integration.name}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Webhook Logs */}
      {activeTab === "webhooks" && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-primary" />
              <span>Recent Webhook Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {webhookLogs.map((log, index) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors gap-3"
                >
                  <div className="flex items-center space-x-4 w-full sm:w-auto">
                    <Badge 
                      className={log.status === "success" ? "status-low" : "status-critical"}
                    >
                      {log.status}
                    </Badge>
                    <div>
                      <p className="font-medium">{log.integration}</p>
                      <p className="text-sm text-muted-foreground">{log.event}</p>
                    </div>
                  </div>
                  <div className="text-sm text-left sm:text-right w-full sm:w-auto mt-2 sm:mt-0">
                    <p className="text-sm">{log.message}</p>
                    <p className="text-xs text-muted-foreground">{log.timestamp}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}