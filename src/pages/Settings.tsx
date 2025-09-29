import { useState } from "react";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, User, Shield, Bell, Palette, Database, Key, Mail, Globe, Save, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import DashboardSectionHeader from "@/components/DashboardSectionHeader";

export default function Settings() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState("profile");
  const [isLoading, setIsLoading] = useState(false);

  // Mock settings state
  const [settings, setSettings] = useState({
    profile: {
      name: user?.name || "Demo User",
      email: user?.email || "demo@teknoalata.com", 
      bio: "AI Bug Triage Specialist",
      timezone: "UTC-8",
      language: "en"
    },
    notifications: {
      emailAlerts: true,
      slackNotifications: true,
      criticalBugs: true,
      weeklyDigest: false,
      teamUpdates: true
    },
    security: {
      twoFactorAuth: false,
      sessionTimeout: "30",
      loginAlerts: true,
      apiAccess: true
    },
    system: {
      defaultView: "dashboard",
      itemsPerPage: "25",
      autoRefresh: true,
      darkMode: true,
      compactMode: false
    }
  });

  const handleSave = async (section: string) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Settings Updated",
      description: `${section.charAt(0).toUpperCase() + section.slice(1)} settings have been saved successfully`,
    });
    
    setIsLoading(false);
  };

  const handleAction = (action: string) => {
    const actionMessages = {
      "Reset Password": "🔒 Password reset email sent - Demo security functionality",
      "Generate API Key": "🔑 New API key generated - Demo authentication token",
      "Export Data": "📦 Data export initiated - Demo backup functionality",
      "Clear Cache": "🧹 System cache cleared - Demo optimization process",
      "Test Integration": "🔗 Testing system integrations - Demo connectivity check",
      "Backup Settings": "💾 Settings backup created - Demo configuration save"
    };

    toast({
      title: "System Action",
      description: actionMessages[action] || `${action} - Demo functionality`,
    });
  };

  const settingSections = [
    { id: "profile", name: "Profile", icon: User },
    { id: "notifications", name: "Notifications", icon: Bell },
    { id: "security", name: "Security", icon: Shield },
    { id: "system", name: "System", icon: SettingsIcon },
    { id: "integrations", name: "Integrations", icon: Database },
    { id: "advanced", name: "Advanced", icon: Key }
  ];

  return (
    <div className="p-6 space-y-6">
      <DashboardSectionHeader title="Settings" subtitle="Configure your account, notifications, and system preferences" showBack />
      <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0 items-end sm:items-center justify-end">
        <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleAction("Backup Settings")}>
          <Save className="w-4 h-4 mr-2" />
          Backup Settings
        </Button>
        <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleAction("Reset Password")}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset Password
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <Card className="glass-card lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <nav className="space-y-2">
              {settingSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === section.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <section.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{section.name}</span>
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Settings Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Profile Settings */}
          {activeSection === "profile" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-primary" />
                    <span>Profile Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <Avatar className="w-16 h-16 sm:w-20 sm:h-20">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xl font-semibold">
                        {settings.profile.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="w-full sm:w-auto">
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">Change Avatar</Button>
                      <p className="text-sm text-muted-foreground mt-1">
                        Upload a new profile picture
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={settings.profile.name}
                        onChange={(e) => setSettings({
                          ...settings,
                          profile: { ...settings.profile, name: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={settings.profile.email}
                        onChange={(e) => setSettings({
                          ...settings,
                          profile: { ...settings.profile, email: e.target.value }
                        })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={settings.profile.bio}
                      onChange={(e) => setSettings({
                        ...settings,
                        profile: { ...settings.profile, bio: e.target.value }
                      })}
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select value={settings.profile.timezone}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UTC-8">Pacific (UTC-8)</SelectItem>
                          <SelectItem value="UTC-5">Eastern (UTC-5)</SelectItem>
                          <SelectItem value="UTC+0">GMT (UTC+0)</SelectItem>
                          <SelectItem value="UTC+1">CET (UTC+1)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="language">Language</Label>
                      <Select value={settings.profile.language}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Español</SelectItem>
                          <SelectItem value="fr">Français</SelectItem>
                          <SelectItem value="de">Deutsch</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-end mt-2">
                    <Button 
                      onClick={() => handleSave("profile")}
                      disabled={isLoading}
                      className="w-full sm:w-auto"
                    >
                      {isLoading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Notification Settings */}
          {activeSection === "notifications" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5 text-primary" />
                    <span>Notification Preferences</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <Label className="text-base">Email Alerts</Label>
                        <p className="text-sm text-muted-foreground">
                          Receive email notifications for important updates
                        </p>
                      </div>
                      <Switch
                        checked={settings.notifications.emailAlerts}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          notifications: { ...settings.notifications, emailAlerts: checked }
                        })}
                      />
                    </div>

                    <Separator />

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <Label className="text-base">Slack Notifications</Label>
                        <p className="text-sm text-muted-foreground">
                          Send notifications to connected Slack channels
                        </p>
                      </div>
                      <Switch
                        checked={settings.notifications.slackNotifications}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          notifications: { ...settings.notifications, slackNotifications: checked }
                        })}
                      />
                    </div>

                    <Separator />

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <Label className="text-base">Critical Bug Alerts</Label>
                        <p className="text-sm text-muted-foreground">
                          Immediate notifications for critical severity bugs
                        </p>
                      </div>
                      <Switch
                        checked={settings.notifications.criticalBugs}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          notifications: { ...settings.notifications, criticalBugs: checked }
                        })}
                      />
                    </div>

                    <Separator />

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <Label className="text-base">Weekly Digest</Label>
                        <p className="text-sm text-muted-foreground">
                          Weekly summary of bug statistics and trends
                        </p>
                      </div>
                      <Switch
                        checked={settings.notifications.weeklyDigest}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          notifications: { ...settings.notifications, weeklyDigest: checked }
                        })}
                      />
                    </div>

                    <Separator />

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <Label className="text-base">Team Updates</Label>
                        <p className="text-sm text-muted-foreground">
                          Notifications when team members update bug status
                        </p>
                      </div>
                      <Switch
                        checked={settings.notifications.teamUpdates}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          notifications: { ...settings.notifications, teamUpdates: checked }
                        })}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-end mt-2">
                    <Button onClick={() => handleSave("notifications")} className="w-full sm:w-auto">
                      <Save className="w-4 h-4 mr-2" />
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Security Settings */}
          {activeSection === "security" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-primary" />
                    <span>Security Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <Label className="text-base">Two-Factor Authentication</Label>
                        <p className="text-sm text-muted-foreground">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                      <Switch
                        checked={settings.security.twoFactorAuth}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          security: { ...settings.security, twoFactorAuth: checked }
                        })}
                      />
                    </div>

                    <Separator />

                    <div>
                      <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                      <Select value={settings.security.sessionTimeout}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                          <SelectItem value="120">2 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base">Login Alerts</Label>
                        <p className="text-sm text-muted-foreground">
                          Get notified of new login attempts
                        </p>
                      </div>
                      <Switch
                        checked={settings.security.loginAlerts}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          security: { ...settings.security, loginAlerts: checked }
                        })}
                      />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base">API Access</Label>
                        <p className="text-sm text-muted-foreground">
                          Allow external applications to access your data
                        </p>
                      </div>
                      <Switch
                        checked={settings.security.apiAccess}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          security: { ...settings.security, apiAccess: checked }
                        })}
                      />
                    </div>
                  </div>

                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-2">
                      <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleAction("Generate API Key")}>
                        <Key className="w-4 h-4 mr-2" />
                        Generate API Key
                      </Button>
                      <Button className="w-full sm:w-auto" onClick={() => handleSave("security")}>
                        <Save className="w-4 h-4 mr-2" />
                        Save Security Settings
                      </Button>
                    </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* System Settings */}
          {activeSection === "system" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <SettingsIcon className="w-5 h-5 text-primary" />
                    <span>System Preferences</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="default-view">Default View</Label>
                      <Select value={settings.system.defaultView}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dashboard">Dashboard</SelectItem>
                          <SelectItem value="bugs">Bug Reports</SelectItem>
                          <SelectItem value="analytics">Analytics</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="items-per-page">Items Per Page</Label>
                      <Select value={settings.system.itemsPerPage}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10">10</SelectItem>
                          <SelectItem value="25">25</SelectItem>
                          <SelectItem value="50">50</SelectItem>
                          <SelectItem value="100">100</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base">Auto-refresh Dashboard</Label>
                        <p className="text-sm text-muted-foreground">
                          Automatically update data every 30 seconds
                        </p>
                      </div>
                      <Switch
                        checked={settings.system.autoRefresh}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          system: { ...settings.system, autoRefresh: checked }
                        })}
                      />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base">Compact Mode</Label>
                        <p className="text-sm text-muted-foreground">
                          Show more data in less space
                        </p>
                      </div>
                      <Switch
                        checked={settings.system.compactMode}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          system: { ...settings.system, compactMode: checked }
                        })}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-2">
                    <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleAction("Clear Cache")}>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Clear Cache
                    </Button>
                    <Button className="w-full sm:w-auto" onClick={() => handleSave("system")}>
                      <Save className="w-4 h-4 mr-2" />
                      Save System Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Other sections would follow similar patterns */}
          {activeSection === "integrations" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Database className="w-5 h-5 text-primary" />
                    <span>Integration Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Integration Management</h3>
                    <p className="text-muted-foreground mb-4">
                      Configure integrations with external services and APIs
                    </p>
                    <Button onClick={() => handleAction("Test Integration")}>
                      Test All Integrations
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeSection === "advanced" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Key className="w-5 h-5 text-primary" />
                    <span>Advanced Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Key className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Advanced Configuration</h3>
                    <p className="text-muted-foreground mb-4">
                      Advanced system settings and developer options
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-3">
                      <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleAction("Export Data")}>
                        Export Data
                      </Button>
                      <Button variant="outline" className="w-full sm:w-auto" onClick={() => handleAction("Generate API Key")}>
                        API Management
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
