import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Vote, LogOut, Plus, BarChart3, Users, Calendar } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import PhilippineFlag from "@/components/PhilippineFlag";

const mockStats = [
  { label: "Total Elections", value: "12", icon: Calendar },
  { label: "Active Candidates", value: "48", icon: Users },
  { label: "Total Votes Cast", value: "3,245", icon: BarChart3 },
];

const mockElections = [
  { id: 1, title: "Barangay Captain Election", level: "barangay", location: "Barangay 1", status: "open", votes: 245 },
  { id: 2, title: "City Mayor Election", level: "city", location: "Manila", status: "open", votes: 1203 },
  { id: 3, title: "National Senator Election", level: "national", location: "Philippines", status: "closed", votes: 1797 },
];

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <PhilippineFlag className="w-10 h-7" />
            <Vote className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">BotoKo Admin</h1>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Dashboard</h2>
          <p className="text-muted-foreground">Manage elections and view results</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {mockStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                    </div>
                    <Icon className="h-10 w-10 text-primary" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Link to="/admin/elections">
            <Button className="w-full h-auto py-6 flex flex-col gap-2">
              <Calendar className="h-6 w-6" />
              <span>Manage Elections</span>
            </Button>
          </Link>
          <Link to="/admin/candidates">
            <Button className="w-full h-auto py-6 flex flex-col gap-2">
              <Users className="h-6 w-6" />
              <span>Manage Candidates</span>
            </Button>
          </Link>
          <Link to="/admin/results">
            <Button className="w-full h-auto py-6 flex flex-col gap-2">
              <BarChart3 className="h-6 w-6" />
              <span>View Results</span>
            </Button>
          </Link>
        </div>

        {/* Recent Elections */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Elections</CardTitle>
                <CardDescription>Overview of recent election activity</CardDescription>
              </div>
              <Link to="/admin/elections">
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Election
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockElections.map((election) => (
                <div
                  key={election.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                >
                  <div>
                    <h3 className="font-semibold text-foreground">{election.title}</h3>
                    <p className="text-sm text-muted-foreground">{election.location}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Total Votes</p>
                      <p className="font-semibold text-foreground">{election.votes}</p>
                    </div>
                    <Badge variant={election.status === "open" ? "default" : "secondary"}>
                      {election.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
