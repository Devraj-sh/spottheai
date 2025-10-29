import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Zap, Trophy, User, Gamepad2 } from "lucide-react";

interface HeroProps {
  onNavigate: (view: "home" | "learn" | "game" | "leaderboard" | "profile") => void;
  completedLearning: boolean;
  userXP: number;
}

const Hero = ({ onNavigate, completedLearning, userXP }: HeroProps) => {
  const getRank = (xp: number) => {
    if (xp >= 20000) return "Guardian of Reality";
    if (xp >= 10000) return "Maze Master";
    if (xp >= 5000) return "Logic Explorer";
    if (xp >= 1000) return "Truth Seeker";
    return "AI Rookie";
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border backdrop-blur-sm bg-white/80">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Brain className="w-8 h-8 text-primary animate-pulse-scale" />
            <h1 className="text-2xl font-bold gradient-text">SPOT THE AI</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <span className="text-muted-foreground">Rank:</span>
              <span className="ml-2 text-primary font-bold">{getRank(userXP)}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">XP:</span>
              <span className="ml-2 text-secondary font-bold">{userXP}</span>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => onNavigate("profile")}
              className="hover:bg-primary/10 transition-colors"
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          {/* Title */}
          <div className="space-y-4 animate-fade-in-up">
            <h2 className="text-6xl md:text-7xl font-black gradient-text">
              THE MAZE OF TRUTH
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Learn to see through illusions. Race the machine. Find what's real.
            </p>
          </div>

          {/* Tagline */}
          <div className="py-6">
            <p className="text-lg text-primary font-semibold animate-pulse-scale">
              "Two players enter. Only one finds what's real."
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card 
              className="playful-card cursor-pointer transition-all hover:scale-105"
              onClick={() => onNavigate("learn")}
            >
              <CardHeader>
                <CardTitle className="text-3xl font-bold gradient-text flex items-center gap-3">
                  <Brain className="w-8 h-8 text-primary" />
                  Decode Reality
                </CardTitle>
                <CardDescription className="text-lg">
                  Master the art of detecting AI-generated content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  6 interactive lessons to sharpen your AI detection skills
                </p>
              </CardContent>
            </Card>

            <Card 
              className="playful-card cursor-pointer transition-all hover:scale-105"
              onClick={() => onNavigate("game")}
            >
              <CardHeader>
                <CardTitle className="text-3xl font-bold gradient-text flex items-center gap-3">
                  <Gamepad2 className="w-8 h-8 text-primary" />
                  Maze of Truth
                </CardTitle>
                <CardDescription className="text-lg">
                  Race through the maze. Choose wisely between AI and human content!
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Solo or multiplayer maze game with power-ups and real-time challenges
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Secondary Actions */}
          <div className="flex gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate("leaderboard")}
              className="border-2 hover:bg-primary/10"
            >
              <Trophy className="w-5 h-5 mr-2" />
              Leaderboard
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white/80 backdrop-blur-sm py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Race through lies. Discover the human touch.</p>
          <p className="mt-2">© 2024 Spot the AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Hero;
