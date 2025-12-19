import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { Card, CardContent } from "../components/ui/card";
import { PlayCircle, Image as ImageIcon } from "lucide-react";

export default function Gallery() {
  return (
    <>
      <div className="w-full bg-primary/5 py-12">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl font-heading font-bold text-primary mb-4">
            Media Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Witness the progress of our students and the vibrant activities at
            our academy.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <Tabs defaultValue="recitations" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="recitations">Student Recitations</TabsTrigger>
            <TabsTrigger value="photos">Event Photos</TabsTrigger>
          </TabsList>

          <TabsContent value="recitations" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Card
                  key={item}
                  className="overflow-hidden group cursor-pointer hover:shadow-lg transition-all"
                >
                  <div className="aspect-video bg-muted relative flex items-center justify-center group-hover:bg-muted/80 transition-colors">
                    <PlayCircle className="h-16 w-16 text-primary opacity-80 group-hover:scale-110 transition-transform" />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg mb-1">Surah Al-Fatiha</h3>
                    <p className="text-sm text-muted-foreground">
                      Recited by: Student Name {item}
                    </p>
                    <p className="text-xs text-secondary mt-2">
                      Level: Intermediate
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="photos">
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div
                  key={item}
                  className="aspect-square bg-muted rounded-xl relative overflow-hidden group"
                >
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors">
                    <ImageIcon className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  {/* Placeholder image logic would go here */}
                </div>
              ))}
            </div>
            <p className="text-center text-muted-foreground mt-8">
              More photos coming soon...
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
