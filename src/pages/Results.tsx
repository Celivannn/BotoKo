import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Vote, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import PhilippineFlag from "@/components/PhilippineFlag";

const mockResults = [
  {
    id: 1,
    election: "Barangay Election 2024",
    level: "barangay",
    location: "Agusan, Cagayan de Oro City",
    totalVotes: 450,
    positions: {
      "Barangay Captain": {
        candidates: [
          { name: "Juan Dela Cruz", votes: 240, percentage: 53 },
          { name: "Maria Santos", votes: 210, percentage: 47 },
        ],
        totalVotes: 450
      },
      "Kagawad": {
        candidates: [
          { name: "Pedro Reyes", votes: 380, percentage: 84 },
          { name: "Ana Garcia", votes: 365, percentage: 81 },
          { name: "Jose Lopez", votes: 340, percentage: 76 },
          { name: "Rosa Fernandez", votes: 320, percentage: 71 },
          { name: "Miguel Torres", votes: 305, percentage: 68 },
          { name: "Carmen Ramos", votes: 290, percentage: 64 },
        ],
        totalVotes: 450,
        note: "Vote for 5 candidates"
      }
    }
  },
  {
    id: 2,
    election: "City Election 2024",
    level: "city",
    location: "Cagayan de Oro City",
    totalVotes: 2500,
    positions: {
      "Mayor": {
        candidates: [
          { name: "Roberto Alvarez", votes: 1350, percentage: 54 },
          { name: "Linda Pascual", votes: 1150, percentage: 46 },
        ],
        totalVotes: 2500
      },
      "Vice Mayor": {
        candidates: [
          { name: "Carlos Mendoza", votes: 1400, percentage: 56 },
          { name: "Teresa Cruz", votes: 1100, percentage: 44 },
        ],
        totalVotes: 2500
      },
      "Councilor": {
        candidates: [
          { name: "Francisco Bautista", votes: 2100, percentage: 84 },
          { name: "Gloria Morales", votes: 2050, percentage: 82 },
          { name: "Antonio Villanueva", votes: 1980, percentage: 79 },
          { name: "Beatriz Santiago", votes: 1900, percentage: 76 },
          { name: "Ramon Castillo", votes: 1850, percentage: 74 },
          { name: "Luz Dela Rosa", votes: 1750, percentage: 70 },
          { name: "Eduardo Navarro", votes: 1650, percentage: 66 },
          { name: "Sofia Diaz", votes: 1550, percentage: 62 },
        ],
        totalVotes: 2500,
        note: "Vote for 5 candidates"
      }
    }
  },
  {
    id: 3,
    election: "National Election 2024",
    level: "national",
    location: "Philippines",
    totalVotes: 15000,
    positions: {
      "President": {
        candidates: [
          { name: "Ferdinand Santos", votes: 8200, percentage: 55 },
          { name: "Isabella Reyes", votes: 6800, percentage: 45 },
        ],
        totalVotes: 15000
      },
      "Vice President": {
        candidates: [
          { name: "Manuel Garcia", votes: 8500, percentage: 57 },
          { name: "Patricia Lopez", votes: 6500, percentage: 43 },
        ],
        totalVotes: 15000
      },
      "Senator": {
        candidates: [
          { name: "Ricardo Torres", votes: 12800, percentage: 85 },
          { name: "Angela Ramos", votes: 12500, percentage: 83 },
          { name: "Vicente Fernandez", votes: 12200, percentage: 81 },
          { name: "Cristina Alvarez", votes: 11900, percentage: 79 },
          { name: "Alejandro Pascual", votes: 11600, percentage: 77 },
          { name: "Margarita Mendoza", votes: 11200, percentage: 75 },
          { name: "Leonardo Cruz", votes: 10800, percentage: 72 },
          { name: "Valentina Bautista", votes: 10400, percentage: 69 },
        ],
        totalVotes: 15000,
        note: "Vote for 5 candidates"
      }
    }
  },
];

const Results = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/admin">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <PhilippineFlag className="w-10 h-7" />
            <Vote className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Election Results</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">Results Dashboard</h2>
          <p className="text-muted-foreground">View vote tallies and election outcomes</p>
        </div>

        <div className="space-y-6">
          {mockResults.map((result) => (
            <Card key={result.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">{result.election}</CardTitle>
                    <CardDescription className="mt-1">{result.location}</CardDescription>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-2">{result.level}</Badge>
                    <p className="text-sm text-muted-foreground">Total Votes</p>
                    <p className="text-2xl font-bold text-foreground">{result.totalVotes}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                {Object.entries(result.positions).map(([position, positionData]: [string, any]) => (
                  <div key={position} className="space-y-4">
                    <div className="border-b pb-2">
                      <h3 className="text-xl font-semibold text-foreground">{position}</h3>
                      {positionData.note && (
                        <p className="text-sm text-muted-foreground">{positionData.note}</p>
                      )}
                    </div>
                    <div className="space-y-4">
                      {positionData.candidates.map((candidate: any, index: number) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold text-foreground">{candidate.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {candidate.votes} votes ({candidate.percentage}%)
                              </p>
                            </div>
                            {index === 0 && (
                              <Badge className="bg-primary">Leading</Badge>
                            )}
                          </div>
                          <Progress value={candidate.percentage} className="h-3" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Results;
