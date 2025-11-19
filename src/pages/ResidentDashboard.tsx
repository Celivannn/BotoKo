import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Vote, LogOut, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import PhilippineFlag from "@/components/PhilippineFlag";

// Mock data
const mockElections = [
  { id: 1, title: "Barangay Election 2024", level: "barangay", location: "Agusan, Cagayan de Oro City", status: "open" },
  { id: 2, title: "City Election 2024", level: "city", location: "Cagayan de Oro City", status: "open" },
  { id: 3, title: "National Election 2024", level: "national", location: "Philippines", status: "open" },
];

const mockCandidates = [
  // Barangay Level - 8 candidates (Vote for 1 Captain + 5 Kagawad)
  { id: 1, electionId: 1, name: "Juan Dela Cruz", position: "Barangay Captain", location: "Agusan", photo: "👤" },
  { id: 2, electionId: 1, name: "Maria Santos", position: "Barangay Captain", location: "Agusan", photo: "👤" },
  { id: 3, electionId: 1, name: "Pedro Reyes", position: "Kagawad", location: "Agusan", photo: "👤" },
  { id: 4, electionId: 1, name: "Ana Garcia", position: "Kagawad", location: "Agusan", photo: "👤" },
  { id: 5, electionId: 1, name: "Jose Lopez", position: "Kagawad", location: "Agusan", photo: "👤" },
  { id: 6, electionId: 1, name: "Rosa Fernandez", position: "Kagawad", location: "Agusan", photo: "👤" },
  { id: 7, electionId: 1, name: "Miguel Torres", position: "Kagawad", location: "Agusan", photo: "👤" },
  { id: 8, electionId: 1, name: "Carmen Ramos", position: "Kagawad", location: "Agusan", photo: "👤" },
  
  // City Level - 12 candidates (Vote for 1 Mayor + 1 Vice Mayor + 5 Councilors)
  { id: 9, electionId: 2, name: "Roberto Alvarez", position: "Mayor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 10, electionId: 2, name: "Linda Pascual", position: "Mayor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 11, electionId: 2, name: "Carlos Mendoza", position: "Vice Mayor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 12, electionId: 2, name: "Teresa Cruz", position: "Vice Mayor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 13, electionId: 2, name: "Francisco Bautista", position: "Councilor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 14, electionId: 2, name: "Gloria Morales", position: "Councilor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 15, electionId: 2, name: "Antonio Villanueva", position: "Councilor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 16, electionId: 2, name: "Beatriz Santiago", position: "Councilor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 17, electionId: 2, name: "Ramon Castillo", position: "Councilor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 18, electionId: 2, name: "Luz Dela Rosa", position: "Councilor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 19, electionId: 2, name: "Eduardo Navarro", position: "Councilor", location: "Cagayan de Oro City", photo: "👤" },
  { id: 20, electionId: 2, name: "Sofia Diaz", position: "Councilor", location: "Cagayan de Oro City", photo: "👤" },
  
  // National Level - 12 candidates (Vote for 1 President + 1 Vice President + 5 Senators)
  { id: 21, electionId: 3, name: "Ferdinand Santos", position: "President", location: "Philippines", photo: "👤" },
  { id: 22, electionId: 3, name: "Isabella Reyes", position: "President", location: "Philippines", photo: "👤" },
  { id: 23, electionId: 3, name: "Manuel Garcia", position: "Vice President", location: "Philippines", photo: "👤" },
  { id: 24, electionId: 3, name: "Patricia Lopez", position: "Vice President", location: "Philippines", photo: "👤" },
  { id: 25, electionId: 3, name: "Ricardo Torres", position: "Senator", location: "Philippines", photo: "👤" },
  { id: 26, electionId: 3, name: "Angela Ramos", position: "Senator", location: "Philippines", photo: "👤" },
  { id: 27, electionId: 3, name: "Vicente Fernandez", position: "Senator", location: "Philippines", photo: "👤" },
  { id: 28, electionId: 3, name: "Cristina Alvarez", position: "Senator", location: "Philippines", photo: "👤" },
  { id: 29, electionId: 3, name: "Alejandro Pascual", position: "Senator", location: "Philippines", photo: "👤" },
  { id: 30, electionId: 3, name: "Margarita Mendoza", position: "Senator", location: "Philippines", photo: "👤" },
  { id: 31, electionId: 3, name: "Leonardo Cruz", position: "Senator", location: "Philippines", photo: "👤" },
  { id: 32, electionId: 3, name: "Valentina Bautista", position: "Senator", location: "Philippines", photo: "👤" },
];

const ResidentDashboard = () => {
  const navigate = useNavigate();
  const [votedElections, setVotedElections] = useState<{[key: number]: any}>({});
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleVote = (candidate: any, electionId: number) => {
    if (votedElections[electionId]) {
      toast.error("You have already voted in this election");
      return;
    }
    
    setSelectedCandidate({ ...candidate, electionId });
    setShowConfirmDialog(true);
  };

  const confirmVote = () => {
    const electionId = selectedCandidate.electionId;
    setVotedElections({
      ...votedElections,
      [electionId]: [...(votedElections[electionId] || []), selectedCandidate.id]
    });
    toast.success(`Vote cast for ${selectedCandidate.name}!`);
    setShowConfirmDialog(false);
    setSelectedCandidate(null);
  };

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/");
  };

  const getPositionVotingRules = (electionId: number) => {
    if (electionId === 1) return { "Barangay Captain": 1, "Kagawad": 5 };
    if (electionId === 2) return { "Mayor": 1, "Vice Mayor": 1, "Councilor": 5 };
    if (electionId === 3) return { "President": 1, "Vice President": 1, "Senator": 5 };
    return {};
  };

  const canVoteForPosition = (electionId: number, position: string) => {
    const votedCandidateIds = votedElections[electionId] || [];
    const votedForPosition = mockCandidates
      .filter(c => votedCandidateIds.includes(c.id) && c.position === position)
      .length;
    const rules = getPositionVotingRules(electionId);
    return votedForPosition < (rules[position] || 0);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <PhilippineFlag className="w-10 h-7" />
            <Vote className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">BotoKo</h1>
          </div>
          <div className="flex gap-3">
            <Link to="/profile">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Your Elections</h2>
          <p className="text-muted-foreground">View and vote in open elections</p>
        </div>

        <div className="space-y-8">
          {mockElections.map((election) => {
            const candidates = mockCandidates.filter(c => c.electionId === election.id);
            const votedInThisElection = votedElections[election.id] || [];
            const rules = getPositionVotingRules(election.id);
            
            // Group candidates by position
            const candidatesByPosition = candidates.reduce((acc, candidate) => {
              if (!acc[candidate.position]) acc[candidate.position] = [];
              acc[candidate.position].push(candidate);
              return acc;
            }, {} as Record<string, typeof candidates>);
            
            return (
              <Card key={election.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">{election.title}</CardTitle>
                      <CardDescription className="text-base mt-1">
                        {election.location}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-sm">{election.level}</Badge>
                      {votedInThisElection.length > 0 && (
                        <Badge className="text-sm">Voted</Badge>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 text-sm text-muted-foreground">
                    <p className="font-semibold mb-1">Voting Rules:</p>
                    {Object.entries(rules).map(([position, count]) => (
                      <p key={position}>• Select {count} {position}{count > 1 ? 's' : ''}</p>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  {Object.entries(candidatesByPosition).map(([position, positionCandidates]) => (
                    <div key={position} className="mb-6">
                      <h4 className="text-lg font-semibold text-foreground mb-3">{position}</h4>
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {positionCandidates.map((candidate) => {
                          const hasVotedForThis = votedInThisElection.includes(candidate.id);
                          const canVote = canVoteForPosition(election.id, candidate.position);
                          
                          return (
                            <Card key={candidate.id} className={hasVotedForThis ? "border-primary" : ""}>
                              <CardContent className="p-4 text-center">
                                <div className="text-5xl mb-2">{candidate.photo}</div>
                                <h4 className="font-semibold text-foreground mb-1">{candidate.name}</h4>
                                <p className="text-sm text-muted-foreground mb-3">{candidate.location}</p>
                                <Button 
                                  className="w-full"
                                  variant={hasVotedForThis ? "secondary" : "default"}
                                  onClick={() => handleVote(candidate, election.id)}
                                  disabled={hasVotedForThis || !canVote}
                                >
                                  {hasVotedForThis ? "Voted" : "Vote"}
                                </Button>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Your Vote</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to vote for <strong>{selectedCandidate?.name}</strong> for{" "}
              <strong>{selectedCandidate?.position}</strong>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmVote}>Confirm Vote</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ResidentDashboard;
