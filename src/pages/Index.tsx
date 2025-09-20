import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import Flashcard from "@/components/Flashcard";
import Scoreboard from "@/components/Scoreboard";
import GameControls from "@/components/GameControls";
import PlayerList from "@/components/PlayerList";
import { Gamepad2, Zap, Trophy, Play } from "lucide-react";
import gamingBg from "@/assets/gaming-bg.jpg";

// Mock data for demo purposes
const mockQuestions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correctAnswer: 1
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"],
    correctAnswer: 2
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    correctAnswer: 3
  }
];

const mockPlayers = [
  { id: "1", name: "Player 1", score: 450, streak: 3, isOnline: true, isHost: true },
  { id: "2", name: "Player 2", score: 380, streak: 1, isOnline: true },
  { id: "3", name: "Player 3", score: 290, streak: 0, isOnline: false },
  { id: "4", name: "You", score: 520, streak: 5, isOnline: true }
];

const Index = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [players, setPlayers] = useState(mockPlayers);
  const [gameStatus, setGameStatus] = useState<'waiting' | 'active' | 'paused' | 'ended'>('waiting');
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number>();
  const [showResult, setShowResult] = useState(false);
  const { toast } = useToast();

  const currentQuestion = mockQuestions[currentQuestionIndex];
  const totalRounds = mockQuestions.length;
  const currentRound = currentQuestionIndex + 1;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (gameStatus === 'active' && timeRemaining > 0 && !isAnswered) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [gameStatus, timeRemaining, isAnswered]);

  const handleStartGame = () => {
    setGameStatus('active');
    setTimeRemaining(30);
    setIsAnswered(false);
    setShowResult(false);
    toast({
      title: "🎮 Game Started!",
      description: "Good luck to all players!",
    });
  };

  const handlePauseGame = () => {
    setGameStatus(gameStatus === 'paused' ? 'active' : 'paused');
  };

  const handleAnswer = (answerIndex: number, isCorrect: boolean) => {
    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    setShowResult(true);

    if (isCorrect) {
      // Update player score
      setPlayers(prev => prev.map(player => 
        player.id === "4" 
          ? { ...player, score: player.score + 100, streak: player.streak + 1 }
          : player
      ));
      
      toast({
        title: "🎉 Correct!",
        description: "+100 points! Keep the streak going!",
      });
    } else {
      // Reset streak on wrong answer
      setPlayers(prev => prev.map(player => 
        player.id === "4" 
          ? { ...player, streak: 0 }
          : player
      ));
      
      toast({
        title: "❌ Wrong Answer",
        description: "Better luck next time!",
        variant: "destructive"
      });
    }

    // Auto advance after 3 seconds
    setTimeout(() => {
      handleNextCard();
    }, 3000);
  };

  const handleTimeUp = () => {
    setIsAnswered(true);
    setShowResult(true);
    
    // Reset streak on timeout
    setPlayers(prev => prev.map(player => 
      player.id === "4" 
        ? { ...player, streak: 0 }
        : player
    ));

    toast({
      title: "⏰ Time's Up!",
      description: "No points awarded for this round.",
      variant: "destructive"
    });

    setTimeout(() => {
      handleNextCard();
    }, 2000);
  };

  const handleNextCard = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTimeRemaining(30);
      setIsAnswered(false);
      setSelectedAnswer(undefined);
      setShowResult(false);
    } else {
      setGameStatus('ended');
      toast({
        title: "🏁 Game Over!",
        description: "Check the final leaderboard!",
      });
    }
  };

  const handleInvitePlayer = () => {
    toast({
      title: "📧 Invite Sent!",
      description: "Share the game link with your friends!",
    });
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: `url(${gamingBg})` }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gamepad2 className="w-8 h-8 text-primary animate-pulse-glow" />
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Flashcard Frenzy
            </h1>
            <Zap className="w-8 h-8 text-warning-orange animate-bounce" />
          </div>
          
          <p className="text-xl text-muted-foreground mb-6">
            Multiplayer quiz game - Be the fastest to answer correctly!
          </p>

          <div className="flex items-center justify-center gap-4">
            <Badge variant="outline" className="px-4 py-2 text-primary border-primary/50">
              <Trophy className="w-4 h-4 mr-2" />
              Competitive Mode
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-success-green border-success-green/50">
              Real-time Multiplayer
            </Badge>
          </div>
        </div>

        {/* Game Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Player List */}
          <div className="lg:col-span-1 order-3 lg:order-1">
            <PlayerList 
              players={players}
              currentPlayerId="4"
              onInvitePlayer={handleInvitePlayer}
            />
          </div>

          {/* Main Game Area */}
          <div className="lg:col-span-2 order-1 lg:order-2 space-y-6">
            {/* Game Controls */}
            <GameControls
              isGameActive={gameStatus === 'active' || gameStatus === 'paused'}
              isPaused={gameStatus === 'paused'}
              timeRemaining={timeRemaining}
              totalTime={30}
              playersCount={players.length}
              onStartGame={handleStartGame}
              onPauseGame={handlePauseGame}
              onNextCard={handleNextCard}
              gameStatus={gameStatus}
            />

            {/* Flashcard */}
            {gameStatus !== 'waiting' && currentQuestion && (
              <div className="animate-bounce-in">
                <Flashcard
                  question={currentQuestion.question}
                  options={currentQuestion.options}
                  correctAnswer={currentQuestion.correctAnswer}
                  onAnswer={handleAnswer}
                  isAnswered={isAnswered}
                  selectedAnswer={selectedAnswer}
                  showResult={showResult}
                />
              </div>
            )}

            {/* Waiting State */}
            {gameStatus === 'waiting' && (
              <div className="text-center py-16">
                <div className="animate-pulse-glow">
                  <Gamepad2 className="w-24 h-24 text-primary mx-auto mb-6" />
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Ready to Play?
                </h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Click "Start Game" when all players are ready!
                </p>
                <Button 
                  onClick={handleStartGame}
                  size="lg"
                  className="bg-gradient-primary hover:shadow-glow transition-all duration-300 px-8 py-4 text-lg"
                >
                  <Play className="w-6 h-6 mr-2" />
                  Start Game
                </Button>
              </div>
            )}

            {/* Game Over State */}
            {gameStatus === 'ended' && (
              <div className="text-center py-16 animate-bounce-in">
                <Trophy className="w-24 h-24 text-warning-orange mx-auto mb-6 animate-pulse-glow" />
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  🎉 Game Complete!
                </h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Great job everyone! Check out the final scores.
                </p>
                <Button 
                  onClick={() => {
                    setCurrentQuestionIndex(0);
                    setGameStatus('waiting');
                    setTimeRemaining(30);
                    setIsAnswered(false);
                    setShowResult(false);
                  }}
                  size="lg"
                  className="bg-gradient-primary hover:shadow-glow transition-all duration-300 px-8 py-4 text-lg"
                >
                  Play Again
                </Button>
              </div>
            )}
          </div>

          {/* Right Sidebar - Scoreboard */}
          <div className="lg:col-span-1 order-2 lg:order-3">
            <Scoreboard 
              players={players}
              currentRound={currentRound}
              totalRounds={totalRounds}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Built with React, TypeScript, and Tailwind CSS
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            🚀 Ready for real-time multiplayer with Supabase integration!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;