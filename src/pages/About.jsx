import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import patternBg from "../assets/bg.png";
import { BookOpen, Heart, Users } from "lucide-react";

export default function About() {
  return (
    <>
      <div className="relative w-full bg-primary py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${patternBg})`,
            backgroundSize: "300px",
          }}
        />
        <div className="container mx-auto relative z-10 px-4 md:px-6 text-center">
          <h1 className="text-4xl font-heading font-bold text-primary-foreground mb-4">
            About Us
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Dedicated to spreading the authentic teachings of the Holy Qur'an to
            students worldwide.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16 space-y-20">
        {/* Academy Introduction */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-bold text-primary">
              Our Academy
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Qur'an Learning Academy is a premier online institute providing
              quality Qur'an education to students of all ages. We bridge the
              gap between students and qualified tutors, ensuring that distance
              is never a barrier to learning the Book of Allah.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our platform uses modern technology to deliver seamless one-on-one
              sessions, making learning accessible, flexible, and effective for
              everyone, regardless of their location.
            </p>
          </div>

          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl bg-muted">
            {/* Placeholder for About Us Image */}
            <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
              <BookOpen className="h-20 w-20 text-primary/20" />
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="grid md:grid-cols-2 gap-8">
          <Card className="bg-primary text-primary-foreground border-none">
            <CardContent className="p-8 space-y-4">
              <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-accent">
                Our Mission
              </h3>
              <p className="text-primary-foreground/80">
                To provide accessible, high-quality Qur'an education to every
                Muslim home, fostering a deep connection with the Divine Book
                through understanding and correct recitation.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-secondary text-secondary-foreground border-none">
            <CardContent className="p-8 space-y-4">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white">
                Our Vision
              </h3>
              <p className="text-secondary-foreground/80">
                To become a globally recognized beacon of Qur'anic light,
                producing a generation that not only recites the Qur'an
                beautifully but also embodies its teachings in their daily
                lives.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Methodology */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-primary mb-4">
              Teaching Methodology
            </h2>
            <p className="text-muted-foreground">
              We follow a structured and proven approach to ensure every student
              masters the curriculum effectively.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Personalized Plans",
                desc: "Customized lesson plans based on the student's age, level, and learning pace.",
              },
              {
                title: "Interactive Learning",
                desc: "Using digital whiteboards and screen sharing to make lessons engaging and clear.",
              },
              {
                title: "Regular Assessments",
                desc: "Weekly and monthly evaluations to track progress and identify areas for improvement.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow"
              >
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold mb-4">
                  {i + 1}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Islamic Values */}
        <section className="bg-muted/30 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl font-heading font-bold text-primary mb-8 text-center">
            Core Values & Ethics
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Sincerity (Ikhlas)",
              "Excellence (Ihsan)",
              "Patience (Sabr)",
              "Respect (Adab)",
              "Commitment",
              "Integrity",
            ].map((val) => (
              <Badge
                key={val}
                variant="secondary"
                className="text-lg px-4 py-2"
              >
                {val}
              </Badge>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
