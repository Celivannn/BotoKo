import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Vote, ArrowLeft, Plus, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const mockElections = [
  { id: 1, title: "Barangay Election 2024", position: "Multiple", level: "barangay", location: "Agusan", city: "Cagayan de Oro City", status: "open" },
  { id: 2, title: "City Election 2024", position: "Multiple", level: "city", location: "Cagayan de Oro City", city: "Cagayan de Oro City", status: "open" },
  { id: 3, title: "National Election 2024", position: "Multiple", level: "national", location: "Philippines", city: "", status: "open" },
];

const ManageElections = () => {
  const [elections, setElections] = useState(mockElections);
  const [showDialog, setShowDialog] = useState(false);
  const [editingElection, setEditingElection] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: "",
    position: "",
    level: "",
    city: "",
    barangay: "",
    status: "open",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingElection) {
      setElections(elections.map(e => e.id === editingElection.id ? { ...e, ...formData, id: e.id } : e));
      toast.success("Election updated successfully");
    } else {
      const newElection = { ...formData, id: Date.now(), location: formData.level === "national" ? "Philippines" : formData.level === "city" ? formData.city : formData.barangay };
      setElections([...elections, newElection]);
      toast.success("Election created successfully");
    }
    
    resetForm();
  };

  const handleEdit = (election: any) => {
    setEditingElection(election);
    setFormData({
      title: election.title,
      position: election.position,
      level: election.level,
      city: election.city || "",
      barangay: election.barangay || "",
      status: election.status,
    });
    setShowDialog(true);
  };

  const handleDelete = (id: number) => {
    setElections(elections.filter(e => e.id !== id));
    toast.success("Election deleted successfully");
  };

  const resetForm = () => {
    setFormData({ title: "", position: "", level: "", city: "", barangay: "", status: "open" });
    setEditingElection(null);
    setShowDialog(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/admin">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Vote className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Manage Elections</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Elections</h2>
            <p className="text-muted-foreground">Create and manage election campaigns</p>
          </div>
          <Button onClick={() => setShowDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Election
          </Button>
        </div>

        <div className="grid gap-4">
          {elections.map((election) => (
            <Card key={election.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">{election.title}</h3>
                    <p className="text-muted-foreground mb-2">{election.position} • {election.location}</p>
                    <div className="flex gap-2">
                      <Badge variant="outline">{election.level}</Badge>
                      <Badge variant={election.status === "open" ? "default" : "secondary"}>
                        {election.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={() => handleEdit(election)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => handleDelete(election.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingElection ? "Edit Election" : "Create New Election"}</DialogTitle>
            <DialogDescription>
              Fill in the election details below
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Election Title</Label>
                <Input
                  placeholder="e.g., Barangay Captain Election 2024"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Position</Label>
                <Input
                  placeholder="e.g., Barangay Captain"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Level</Label>
                <Select value={formData.level} onValueChange={(value) => setFormData({ ...formData, level: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="barangay">Barangay</SelectItem>
                    <SelectItem value="city">City</SelectItem>
                    <SelectItem value="national">National</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.level === "city" || formData.level === "barangay" ? (
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input
                    placeholder="e.g., Manila"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required
                  />
                </div>
              ) : null}

              {formData.level === "barangay" ? (
                <div className="space-y-2">
                  <Label>Barangay</Label>
                  <Input
                    placeholder="e.g., Barangay 1"
                    value={formData.barangay}
                    onChange={(e) => setFormData({ ...formData, barangay: e.target.value })}
                    required
                  />
                </div>
              ) : null}

              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={resetForm}>
                Cancel
              </Button>
              <Button type="submit">
                {editingElection ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ManageElections;
