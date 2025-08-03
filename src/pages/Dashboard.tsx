import { VanquishLayout } from "@/components/VanquishLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Users, Settings, Activity } from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Users",
      value: "1,248",
      change: "+12%",
      icon: Users,
    },
    {
      title: "Active Sessions",
      value: "89",
      change: "+5%",
      icon: Activity,
    },
    {
      title: "System Status",
      value: "Online",
      change: "99.9%",
      icon: Settings,
    },
    {
      title: "Performance",
      value: "Excellent",
      change: "+2.1ms",
      icon: BarChart3,
    },
  ];

  return (
    <VanquishLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-vanquish-text-muted">
            Welcome back, admin. Here's your system overview.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-vanquish-panel border-vanquish-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-vanquish-text-muted">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-vanquish-text-muted" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-vanquish-success">
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card className="bg-vanquish-panel border-vanquish-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "User logged in", user: "john.doe", time: "2 minutes ago", status: "success" },
                { action: "Configuration updated", user: "admin", time: "15 minutes ago", status: "info" },
                { action: "New ticket created", user: "sarah.smith", time: "1 hour ago", status: "warning" },
                { action: "System backup completed", user: "system", time: "2 hours ago", status: "success" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-vanquish-accent/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{activity.action}</p>
                      <p className="text-xs text-vanquish-text-muted">by {activity.user}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      className={`text-xs ${
                        activity.status === 'success' ? 'bg-vanquish-success' :
                        activity.status === 'warning' ? 'bg-vanquish-warning' :
                        'bg-primary'
                      } text-white`}
                    >
                      {activity.status}
                    </Badge>
                    <span className="text-xs text-vanquish-text-muted">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </VanquishLayout>
  );
};

export default Dashboard;