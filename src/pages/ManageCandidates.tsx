import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Vote, ArrowLeft, Plus, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const mockElections = [
  { id: 1, title: "Barangay Election 2024" },
  { id: 2, title: "City Election 2024" },
  { id: 3, title: "National Election 2024" },
];

const mockCandidates = [
  // Barangay Level - 8 candidates (1 Captain position, 5 Kagawad positions)
  { id: 1, name: "Juan Dela Cruz", position: "Barangay Captain", electionId: 1, location: "Agusan, Cagayan de Oro City" },
  { id: 2, name: "Maria Santos", position: "Barangay Captain", electionId: 1, location: "Agusan, Cagayan de Oro City" },
  { id: 3, name: "Pedro Reyes", position: "Kagawad", electionId: 1, location: "Agusan, Cagayan de Oro City" },
  { id: 4, name: "Ana Garcia", position: "Kagawad", electionId: 1, location: "Agusan, Cagayan de Oro City" },
  { id: 5, name: "Jose Lopez", position: "Kagawad", electionId: 1, location: "Agusan, Cagayan de Oro City" },
  { id: 6, name: "Rosa Fernandez", position: "Kagawad", electionId: 1, location: "Agusan, Cagayan de Oro City" },
  { id: 7, name: "Miguel Torres", position: "Kagawad", electionId: 1, location: "Agusan, Cagayan de Oro City" },
  { id: 8, name: "Carmen Ramos", position: "Kagawad", electionId: 1, location: "Agusan, Cagayan de Oro City" },
  
  // City Level - 12 candidates (1 Mayor, 1 Vice Mayor, 5 Councilors)
  { id: 9, name: "Roberto Alvarez", position: "Mayor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 10, name: "Linda Pascual", position: "Mayor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 11, name: "Carlos Mendoza", position: "Vice Mayor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 12, name: "Teresa Cruz", position: "Vice Mayor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 13, name: "Francisco Bautista", position: "Councilor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 14, name: "Gloria Morales", position: "Councilor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 15, name: "Antonio Villanueva", position: "Councilor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 16, name: "Beatriz Santiago", position: "Councilor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 17, name: "Ramon Castillo", position: "Councilor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 18, name: "Luz Dela Rosa", position: "Councilor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 19, name: "Eduardo Navarro", position: "Councilor", electionId: 2, location: "Cagayan de Oro City" },
  { id: 20, name: "Sofia Diaz", position: "Councilor", electionId: 2, location: "Cagayan de Oro City" },
  
  // National Level - 12 candidates (1 President, 1 Vice President, 5 Senators)
  { id: 21, name: "Ferdinand Santos", position: "President", electionId: 3, location: "Philippines" },
  { id: 22, name: "Isabella Reyes", position: "President", electionId: 3, location: "Philippines" },
  { id: 23, name: "Manuel Garcia", position: "Vice President", electionId: 3, location: "Philippines" },
  { id: 24, name: "Patricia Lopez", position: "Vice President", electionId: 3, location: "Philippines" },
  { id: 25, name: "Ricardo Torres", position: "Senator", electionId: 3, location: "Philippines" },
  { id: 26, name: "Angela Ramos", position: "Senator", electionId: 3, location: "Philippines" },
  { id: 27, name: "Vicente Fernandez", position: "Senator", electionId: 3, location: "Philippines" },
  { id: 28, name: "Cristina Alvarez", position: "Senator", electionId: 3, location: "Philippines" },
  { id: 29, name: "Alejandro Pascual", position: "Senator", electionId: 3, location: "Philippines" },
  { id: 30, name: "Margarita Mendoza", position: "Senator", electionId: 3, location: "Philippines" },
  { id: 31, name: "Leonardo Cruz", position: "Senator", electionId: 3, location: "Philippines" },
  { id: 32, name: "Valentina Bautista", position: "Senator", electionId: 3, location: "Philippines" },
];

const ManageCandidates = () => {
  const [candidates, setCandidates] = useState(mockCandidates);
  const [showDialog, setShowDialog] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    position: "",
    electionId: "",
    location: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingCandidate) {
      setCandidates(candidates.map(c => c.id === editingCandidate.id ? { ...c, ...formData, id: c.id, electionId: parseInt(formData.electionId) } : c));
      toast.success("Candidate updated successfully");
    } else {
      const newCandidate = { ...formData, id: Date.now(), electionId: parseInt(formData.electionId) };
      setCandidates([...candidates, newCandidate]);
      toast.success("Candidate added successfully");
    }
    
    resetForm();
  };

  const handleEdit = (candidate: any) => {
    setEditingCandidate(candidate);
    setFormData({
      name: candidate.name,
      position: candidate.position,
      electionId: candidate.electionId.toString(),
      location: candidate.location,
    });
    setShowDialog(true);
  };

  const handleDelete = (id: number) => {
    setCandidates(candidates.filter(c => c.id !== id));
    toast.success("Candidate deleted successfully");
  };

  const resetForm = () => {
    setFormData({ name: "", position: "", electionId: "", location: "" });
    setEditingCandidate(null);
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
            <h1 className="text-2xl font-bold text-foreground">Manage Candidates</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Candidates</h2>
            <p className="text-muted-foreground">Add and manage election candidates</p>
          </div>
          <Button onClick={() => setShowDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Candidate
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {candidates.map((candidate) => (
            <Card key={candidate.id}>
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="text-6xl mb-3">👤</div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{candidate.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{candidate.position}</p>
                  <Badge variant="outline">{candidate.location}</Badge>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => handleEdit(candidate)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => handleDelete(candidate.id)}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingCandidate ? "Edit Candidate" : "Add New Candidate"}</DialogTitle>
            <DialogDescription>Fill in the candidate details below</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  placeholder="e.g., Juan Dela Cruz"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                <Label>Election</Label>
                <Select value={formData.electionId} onValueChange={(value) => setFormData({ ...formData, electionId: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select election" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockElections.map((election) => (
                      <SelectItem key={election.id} value={election.id.toString()}>
                        {election.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  placeholder="e.g., Barangay 1, Manila"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={resetForm}>
                Cancel
              </Button>
              <Button type="submit">
                {editingCandidate ? "Update" : "Add"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ManageCandidates;
