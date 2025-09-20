import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, SkipForward, Users, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface GameControlsProps {
  isGameActive: boolean;
  isPaused: boolean;
  timeRemaining: number;
  totalTime: number;
  playersCount: number;
  onStartGame: () => void;
  onPauseGame: () => void;
  onNextCard: () => void;
  gameStatus: 'waiting' | 'active' | 'paused' | 'ended';
}

export default function GameControls({
  isGameActive,
  isPaused,
  timeRemaining,
  totalTime,
  playersCount,
  onStartGame,
  onPauseGame,
  onNextCard,
  gameStatus
}: GameControlsProps) {
  const progressPercentage = totalTime > 0 ? ((totalTime - timeRemaining) / totalTime) * 100 : 0;

  return (
    <Card className="bg-gradient-card border-electric/30 shadow-card">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className={cn(
              "px-3 py-1",
              gameStatus === 'active' && "border-success-green text-success-green",
              gameStatus === 'paused' && "border-warning-orange text-warning-orange",
              gameStatus === 'waiting' && "border-muted text-muted-foreground",
              gameStatus === 'ended' && "border-danger-red text-danger-red"
            )}>
              {gameStatus.toUpperCase()}
            </Badge>
            
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{playersCount} players</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-primary">
            <Clock className="w-5 h-5" />
            <span className="text-2xl font-mono font-bold">
              {Math.ceil(timeRemaining)}s
            </span>
          </div>
        </div>

        {isGameActive && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Time Progress</span>
              <span className="text-sm text-primary font-semibold">
                {Math.ceil(timeRemaining)}s remaining
              </span>
            </div>
            <Progress 
              value={progressPercentage} 
              className="h-2 bg-muted/30"
            />
          </div>
        )}

        <div className="flex gap-3">
          {!isGameActive ? (
            <Button
              onClick={onStartGame}
              className="flex-1 bg-gradient-primary hover:shadow-glow transition-all duration-300"
              size="lg"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Game
            </Button>
          ) : (
            <>
              <Button
                onClick={onPauseGame}
                variant="outline"
                className="hover:bg-warning-orange/20 hover:border-warning-orange/50 hover:text-warning-orange"
                size="lg"
              >
                <Pause className="w-5 h-5 mr-2" />
                {isPaused ? 'Resume' : 'Pause'}
              </Button>
              
              <Button
                onClick={onNextCard}
                variant="outline"
                className="hover:bg-primary/20 hover:border-primary/50 hover:text-primary"
                size="lg"
              >
                <SkipForward className="w-5 h-5 mr-2" />
                Next Card
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}