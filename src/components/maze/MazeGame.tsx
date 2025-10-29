import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Zap, Compass, Snowflake } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import MazeCanvas from "./MazeCanvas";
import GameHUD from "./GameHUD";
import ContentGate from "./ContentGate";

interface MazeGameProps {
  mode: "solo" | "multiplayer";
  onComplete: (score: number) => void;
  onBack: () => void;
}

type PowerUp = "speed" | "compass" | "freeze";

interface Gate {
  id: string;
  type: "ai" | "human";
  content: string;
  position: { x: number; z: number };
}

const MazeGame = ({ mode, onComplete, onBack }: MazeGameProps) => {
  const { toast } = useToast();
  const [score, setScore] = useState(0);
  const [gameTime, setGameTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentGate, setCurrentGate] = useState<Gate | null>(null);
  const [playerPosition, setPlayerPosition] = useState({ x: 0, z: 0 });
  const [opponentPosition, setOpponentPosition] = useState({ x: 5, z: 5 });
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [activePowerUp, setActivePowerUp] = useState<PowerUp | null>(null);
  const [isFrozen, setIsFrozen] = useState(false);

  const gates: Gate[] = [
    {
      id: "gate1",
      type: "ai",
      content: "Furthermore, it is important to note that the implementation of this solution provides comprehensive benefits across all stakeholders.",
      position: { x: 3, z: 0 }
    },
    {
      id: "gate2",
      type: "human",
      content: "I can't believe it! Just saw the craziest sunset – my phone camera doesn't do it justice though 😍",
      position: { x: 0, z: 3 }
    },
    {
      id: "gate3",
      type: "ai",
      content: "As an AI language model, I can provide you with a detailed explanation of the aforementioned topic.",
      position: { x: -3, z: 0 }
    },
    {
      id: "gate4",
      type: "human",
      content: "Made pasta tonight. Burned it a bit but honestly? Still tasted pretty good lol",
      position: { x: 0, z: -3 }
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setGameTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    // Check if player is near a gate
    gates.forEach(gate => {
      const distance = Math.sqrt(
        Math.pow(playerPosition.x - gate.position.x, 2) + 
        Math.pow(playerPosition.z - gate.position.z, 2)
      );
      
      if (distance < 1.5 && !currentGate) {
        setCurrentGate(gate);
        setIsPlaying(false);
      }
    });
  }, [playerPosition]);

  // Simulate opponent movement in multiplayer
  useEffect(() => {
    if (mode !== "multiplayer" || !isPlaying) return;

    const moveOpponent = setInterval(() => {
      setOpponentPosition(prev => ({
        x: prev.x + (Math.random() - 0.5) * 0.5,
        z: prev.z + (Math.random() - 0.5) * 0.5
      }));
    }, 200);

    return () => clearInterval(moveOpponent);
  }, [mode, isPlaying]);

  const handleGateChoice = (choice: "ai" | "human") => {
    if (!currentGate) return;

    const isCorrect = choice === currentGate.type;
    
    if (isCorrect) {
      setScore(prev => prev + 50);
      toast({
        title: "Correct! ✅",
        description: "Gate opened! Keep going!",
      });
      
      // Add random power-up
      if (Math.random() > 0.5) {
        const powerUp: PowerUp = ["speed", "compass", "freeze"][Math.floor(Math.random() * 3)] as PowerUp;
        setPowerUps(prev => [...prev, powerUp]);
        toast({
          title: "Power-up collected!",
          description: `You got ${powerUp}!`,
        });
      }
    } else {
      setScore(prev => prev - 20);
      setIsFrozen(true);
      toast({
        title: "Wrong! ❌",
        description: "Frozen for 3 seconds!",
        variant: "destructive",
      });
      
      setTimeout(() => {
        setIsFrozen(false);
      }, 3000);
    }

    setCurrentGate(null);
    setIsPlaying(true);

    // Check win condition
    if (Math.abs(playerPosition.x) < 0.5 && Math.abs(playerPosition.z) < 0.5) {
      handleGameEnd();
    }
  };

  const usePowerUp = (powerUp: PowerUp) => {
    setActivePowerUp(powerUp);
    setPowerUps(prev => prev.filter(p => p !== powerUp));

    if (powerUp === "freeze" && mode === "multiplayer") {
      toast({
        title: "Opponent Frozen! ❄️",
        description: "Your opponent is frozen for 5 seconds!",
      });
    } else if (powerUp === "speed") {
      toast({
        title: "Speed Boost! ⚡",
        description: "Move faster for 10 seconds!",
      });
      setTimeout(() => setActivePowerUp(null), 10000);
    } else if (powerUp === "compass") {
      toast({
        title: "Truth Compass! 🧭",
        description: "The correct path is revealed!",
      });
      setTimeout(() => setActivePowerUp(null), 5000);
    }
  };

  const handleGameEnd = () => {
    setIsPlaying(false);
    const finalScore = score + Math.max(0, 500 - gameTime * 2);
    
    toast({
      title: "🎉 Victory!",
      description: `You found the truth! Final score: ${finalScore}`,
    });
    
    setTimeout(() => {
      onComplete(finalScore);
      onBack();
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border backdrop-blur-sm bg-background/80 z-20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={onBack}
            className="hover:bg-primary/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>

          <div className="flex gap-4">
            {powerUps.map((powerUp, idx) => (
              <Button
                key={idx}
                size="sm"
                onClick={() => usePowerUp(powerUp)}
                className="bg-gradient-to-r from-primary to-secondary hover:scale-110 transition-transform"
              >
                {powerUp === "speed" && <Zap className="w-4 h-4" />}
                {powerUp === "compass" && <Compass className="w-4 h-4" />}
                {powerUp === "freeze" && <Snowflake className="w-4 h-4" />}
              </Button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 relative">
        <MazeCanvas
          playerPosition={playerPosition}
          opponentPosition={mode === "multiplayer" ? opponentPosition : null}
          gates={gates}
          onPlayerMove={setPlayerPosition}
          isFrozen={isFrozen}
          speedBoost={activePowerUp === "speed"}
          showCompass={activePowerUp === "compass"}
        />

        <GameHUD
          score={score}
          time={gameTime}
          mode={mode}
        />

        {currentGate && (
          <ContentGate
            content={currentGate.content}
            onChoice={handleGateChoice}
          />
        )}
      </main>
    </div>
  );
};

export default MazeGame;
