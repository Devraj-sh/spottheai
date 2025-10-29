import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, User } from "lucide-react";

interface ContentGateProps {
  content: string;
  onChoice: (choice: "ai" | "human") => void;
}

const ContentGate = ({ content, onChoice }: ContentGateProps) => {
  return (
    <div className="absolute inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center z-30 animate-fade-in">
      <Card className="playful-card max-w-2xl w-full mx-4 animate-bounce-in">
        <CardHeader>
          <CardTitle className="text-3xl gradient-text">Choose Wisely</CardTitle>
          <CardDescription className="text-lg">
            Is this content created by AI or Human?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-6 bg-muted rounded-xl">
            <p className="text-lg italic">&ldquo;{content}&rdquo;</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              size="lg"
              onClick={() => onChoice("ai")}
              className="h-auto py-6 flex-col gap-2 bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white group"
            >
              <Bot className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-bold">AI Generated</span>
            </Button>

            <Button
              size="lg"
              onClick={() => onChoice("human")}
              className="h-auto py-6 flex-col gap-2 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white group"
            >
              <User className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-bold">Human Created</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContentGate;
