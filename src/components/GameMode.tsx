import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Users, User } from "lucide-react";
import MazeGame from "./maze/MazeGame";

interface GameModeProps {
  onComplete: (score: number) => void;
  onBack: () => void;
}

type GameState = "menu" | "solo" | "multiplayer";

const GameMode = ({ onComplete, onBack }: GameModeProps) => {
  const [gameState, setGameState] = useState<GameState>("menu");

  if (gameState === "solo") {
    return <MazeGame mode="solo" onComplete={onComplete} onBack={() => setGameState("menu")} />;
  }

  if (gameState === "multiplayer") {
    return <MazeGame mode="multiplayer" onComplete={onComplete} onBack={() => setGameState("menu")} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="hover:bg-primary/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-5xl font-bold gradient-text">Maze of Truth</h2>
            <p className="text-xl text-muted-foreground">
              Navigate the maze, choose between AI and Human content gates
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card 
              className="playful-card cursor-pointer group"
              onClick={() => setGameState("solo")}
            >
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-playful-pink flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <User className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Solo Mode</CardTitle>
                <CardDescription>
                  Race against time through the maze
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>⚡ Navigate through AI vs Human gates</li>
                  <li>🎯 Collect power-ups and speed boosts</li>
                  <li>🏆 Beat your high score</li>
                  <li>🧠 Learn from Orbi's insights</li>
                </ul>
              </CardContent>
            </Card>

            <Card 
              className="playful-card cursor-pointer group"
              onClick={() => setGameState("multiplayer")}
            >
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Multiplayer Mode</CardTitle>
                <CardDescription>
                  Challenge a friend in real-time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>👥 Compete with another player</li>
                  <li>❄️ Use power-ups to freeze opponents</li>
                  <li>🚀 First to the real exit wins</li>
                  <li>🎮 Real-time multiplayer action</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GameMode;
