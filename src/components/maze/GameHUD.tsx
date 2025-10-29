import { Clock, Trophy } from "lucide-react";

interface GameHUDProps {
  score: number;
  time: number;
  mode: "solo" | "multiplayer";
}

const GameHUD = ({ score, time, mode }: GameHUDProps) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="absolute top-24 right-8 space-y-4 z-10">
      <div className="playful-card p-6 space-y-4 bg-white/95 backdrop-blur-sm min-w-[200px]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Score</p>
            <p className="text-2xl font-bold gradient-text">{score}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-playful-blue flex items-center justify-center">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Time</p>
            <p className="text-2xl font-bold text-foreground">{formatTime(time)}</p>
          </div>
        </div>

        {mode === "multiplayer" && (
          <div className="pt-4 border-t border-border">
            <p className="text-sm font-semibold text-primary">Multiplayer Mode</p>
            <p className="text-xs text-muted-foreground">Race your opponent!</p>
          </div>
        )}
      </div>

      <div className="playful-card p-4 bg-white/95 backdrop-blur-sm">
        <p className="text-sm font-semibold mb-2">Controls</p>
        <div className="text-xs text-muted-foreground space-y-1">
          <p>↑/W - Move Forward</p>
          <p>↓/S - Move Backward</p>
          <p>←/A - Move Left</p>
          <p>→/D - Move Right</p>
        </div>
      </div>
    </div>
  );
};

export default GameHUD;
