import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface Player {
  id: string;
  name: string;
  score: number;
  streak: number;
  isOnline: boolean;
}

interface ScoreboardProps {
  players: Player[];
  currentRound: number;
  totalRounds: number;
}

export default function Scoreboard({ players, currentRound, totalRounds }: ScoreboardProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <Card className="bg-gradient-card border-electric/30 shadow-card">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Trophy className="w-6 h-6 text-warning-orange" />
            Leaderboard
          </h2>
          <Badge variant="outline" className="text-electric border-electric/50">
            Round {currentRound}/{totalRounds}
          </Badge>
        </div>

        <div className="space-y-3">
          {sortedPlayers.map((player, index) => (
            <div
              key={player.id}
              className={cn(
                "flex items-center justify-between p-4 rounded-lg transition-all duration-300",
                index === 0 && "bg-gradient-primary shadow-glow animate-pulse-glow",
                index === 1 && "bg-secondary/20 border border-secondary/30",
                index === 2 && "bg-warning-orange/20 border border-warning-orange/30",
                index > 2 && "bg-muted/20 border border-muted/30",
                "hover:scale-105"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
                  index === 0 && "bg-warning-orange text-warning-orange-foreground",
                  index === 1 && "bg-muted text-muted-foreground",
                  index === 2 && "bg-warning-orange/60 text-warning-orange-foreground",
                  index > 2 && "bg-muted/60 text-muted-foreground"
                )}>
                  {index + 1}
                </div>
                
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">
                      {player.name}
                    </span>
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      player.isOnline ? "bg-success-green animate-pulse" : "bg-muted"
                    )} />
                  </div>
                  
                  {player.streak > 1 && (
                    <div className="flex items-center gap-1 text-sm text-warning-orange">
                      <Zap className="w-3 h-3" />
                      {player.streak} streak
                    </div>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1 text-lg font-bold text-primary">
                  <Star className="w-4 h-4" />
                  {player.score}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}