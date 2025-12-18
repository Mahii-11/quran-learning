import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useToast } from "../hooks/use-toast";

export default function AskQuestion() {
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Question Submitted",
      description:
        "A qualified teacher will review your question and respond shortly.",
    });
  };

  return (
    <>
      <div className="container mx-auto px-4 md:px-6 py-16 max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-heading font-bold text-primary mb-2">
            Ask a Question
          </h1>
          <p className="text-muted-foreground">
            Get religious guidance from our qualified teachers. Your privacy is
            respected.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Submit Your Question</CardTitle>
            <CardDescription>
              Please provide as much detail as possible to help us give you an
              accurate answer.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your Name" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact">Email / WhatsApp</Label>
                  <Input
                    id="contact"
                    placeholder="contact@example.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fiqh">Fiqh (Jurisprudence)</SelectItem>
                    <SelectItem value="tajweed">Tajweed Rules</SelectItem>
                    <SelectItem value="aqeedah">Aqeedah (Beliefs)</SelectItem>
                    <SelectItem value="general">General Advice</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="question">Your Question</Label>
                <Textarea
                  id="question"
                  placeholder="Type your question here..."
                  className="min-h-37.5"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90"
              >
                Submit Question
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
