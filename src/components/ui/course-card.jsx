import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Clock, Users } from "lucide-react";

export function CourseCard({
  title,
  description,
  duration,
  type,
  target,
  image,
}) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-lg transition-shadow border-primary/10">
      {image && (
        <div className="h-48 w-full overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
          />
        </div>
      )}

      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge
            variant="outline"
            className="border-secondary  bg-secondary/10"
          >
            {type}
          </Badge>
        </div>

        <CardTitle className="text-xl font-heading text-primary">
          {title}
        </CardTitle>
        <CardDescription className="line-clamp-2 mt-2">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4 text-secondary" />
          <span>{duration}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4 text-secondary" />
          <span>{target}</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button className="w-full bg-primary hover:bg-primary/90">
          Enroll Now
        </Button>
      </CardFooter>
    </Card>
  );
}
