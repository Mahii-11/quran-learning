import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Trophy, Star, Medal } from "lucide-react";

const CHAMPIONS = [
  {
    name: "Abdullah Khan",
    title: "Tajweed Master",
    level: "Advanced",
    image: null,
  },
  { name: "Sarah Ahmed", title: "Hifz Star", level: "Juz 30", image: null },
  { name: "Omar Ali", title: "Quiz Winner", level: "Basic", image: null },
  {
    name: "Aisha Yusuf",
    title: "Best Reciter",
    level: "Intermediate",
    image: null,
  },
];

export default function Achievements() {
  return (
    <>
      <div className="w-full bg-secondary/5 py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Trophy className="h-16 w-16 mx-auto text-secondary mb-4" />
          <h1 className="text-4xl font-heading font-bold text-primary mb-4">
            Hall of Fame
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Celebrating our students' dedication and success in their Qur'anic
            journey.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CHAMPIONS.map((student, i) => (
            <Card
              key={i}
              className="text-center overflow-hidden hover:shadow-lg transition-shadow border-primary/10"
            >
              <div className="h-32 bg-gradient-to-b from-primary/10 to-transparent flex items-center justify-center pt-6">
                <div className="h-20 w-20 rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center overflow-hidden">
                  <span className="text-2xl font-bold text-primary">
                    {student.name.charAt(0)}
                  </span>
                </div>
              </div>

              <CardContent className="pt-2 pb-6 space-y-2">
                <h3 className="font-bold text-lg">{student.name}</h3>
                <Badge variant="secondary" className="mb-2">
                  {student.title}
                </Badge>

                <div className="flex items-center justify-center gap-1 text-yellow-500">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>

                <p className="text-sm text-muted-foreground mt-2">
                  Level: {student.level}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
