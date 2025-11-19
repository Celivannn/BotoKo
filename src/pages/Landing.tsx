import { Button } from "@/components/ui/button";
import { Shield, Vote, Users, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import PhilippineFlag from "@/components/PhilippineFlag";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <PhilippineFlag className="w-10 h-7" />
            <Vote className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">BotoKo</h1>
          </div>
          <div className="flex gap-3">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-background to-secondary/20 overflow-hidden">
        {/* Philippine Stars Decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
          <div className="absolute top-20 left-10 text-6xl text-philippines-yellow">⭐</div>
          <div className="absolute top-40 right-20 text-5xl text-philippines-yellow">⭐</div>
          <div className="absolute bottom-40 left-20 text-4xl text-philippines-yellow">⭐</div>
          <div className="absolute bottom-20 right-10 text-6xl text-philippines-yellow">⭐</div>
          <div className="absolute top-1/2 left-1/4 text-5xl text-philippines-yellow">☀️</div>
          <div className="absolute top-1/3 right-1/3 text-4xl text-philippines-yellow">⭐</div>
        </div>
        <div className="container relative mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-5xl font-bold text-foreground mb-6">
              Your Voice, Your Vote, Secured
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              A transparent, secure, and accessible online voting platform for barangay, city, and national elections.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="text-lg">
                  Get Started
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="text-lg">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            Why BotoKo?
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-card-foreground mb-2">Secure & Private</h4>
              <p className="text-muted-foreground">
                Your vote is encrypted and protected with industry-standard security measures.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Vote className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-card-foreground mb-2">Easy to Use</h4>
              <p className="text-muted-foreground">
                Simple, intuitive interface designed for voters of all technical levels.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-card-foreground mb-2">Accessible</h4>
              <p className="text-muted-foreground">
                Vote from anywhere, on any device, during the election period.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-center text-foreground mb-12">
              Built on Trust
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Transparent Process</h4>
                  <p className="text-muted-foreground">Every vote is counted accurately and transparently.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Role-Based Access</h4>
                  <p className="text-muted-foreground">Different levels of administration for proper governance.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">One Vote Per Election</h4>
                  <p className="text-muted-foreground">Fair voting system ensures one person, one vote.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Location-Based Eligibility</h4>
                  <p className="text-muted-foreground">Only eligible voters can participate in their local elections.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 VoteSecure. A secure, transparent voting platform.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
