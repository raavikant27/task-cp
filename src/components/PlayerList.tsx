import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, UserPlus, Crown, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface Player {
  id: string;
  name: string;
  score: number;
  streak: number;
  isOnline: boolean;
  avatar?: string;
  isHost?: boolean;
}

interface PlayerListProps {
  players: Player[];
  currentPlayerId?: string;
  onInvitePlayer: () => void;
}

export default function PlayerList({ 
  players, 
  currentPlayerId, 
  onInvitePlayer 
}: PlayerListProps) {
  return (
    <Card className="bg-gradient-card border-electric/30 shadow-card">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Players ({players.length})
          </h3>
          
          <Button
            onClick={onInvitePlayer}
            variant="outline"
            size="sm"
            className="hover:bg-primary/20 hover:border-primary/50 hover:text-primary"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Invite
          </Button>
        </div>

        <div className="space-y-3">
          {players.map((player) => (
            <div
              key={player.id}
              className={cn(
                "flex items-center justify-between p-3 rounded-lg transition-all duration-200",
                "bg-muted/20 border border-muted/30 hover:border-primary/30",
                player.id === currentPlayerId && "bg-primary/10 border-primary/50",
                "hover:scale-102"
              )}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                    {player.avatar ? (
                      <img 
                        src={player.avatar} 
                        alt={player.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <User className="w-5 h-5 text-primary-foreground" />
                    )}
                  </div>
                  
                  <div className={cn(
                    "absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-card",
                    player.isOnline ? "bg-success-green" : "bg-muted"
                  )} />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "font-semibold",
                      player.id === currentPlayerId ? "text-primary" : "text-foreground"
                    )}>
                      {player.name}
                      {player.id === currentPlayerId && " (You)"}
                    </span>
                    
                    {player.isHost && (
                      <Crown className="w-4 h-4 text-warning-orange" />
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Badge variant="secondary" className="text-xs">
                      {player.score} pts
                    </Badge>
                    
                    {player.streak > 1 && (
                      <Badge variant="outline" className="text-xs border-warning-orange/50 text-warning-orange">
                        <Zap className="w-3 h-3 mr-1" />
                        {player.streak}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className={cn(
                "w-2 h-2 rounded-full",
                player.isOnline ? "bg-success-green animate-pulse" : "bg-muted"
              )} />
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}