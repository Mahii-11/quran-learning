import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { FEATURES, COURSES } from "../lib/constants";
import {
  ArrowRight,
  MessageCircle,
  Trophy,
  Video,
  Users,
  BookOpen,
  GraduationCap,
  CheckCircle,
  PlayCircle,
} from "lucide-react";
import { Link } from "react-router";
import patternBg from "../assets/bg.png";
import qaidaImage from "../assets/qaida.png";
import quranImage from "../assets/quran.png";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 bg-white flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Subtle Background Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url(${patternBg})`,
            backgroundSize: "400px",
          }}
        />

        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-125 bg-primary/5 blur-[120px] rounded-full -z-10" />

        <div className="container mx-auto relative z-10 px-4 md:px-6 max-w-5xl space-y-8">
          {/* Bismillah Calligraphy */}
          <div className="font-arabic text-3xl md:text-4xl text-gray-800 mb-6 animate-in fade-in zoom-in duration-1000 select-none opacity-80">
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl font-sans font-extrabold tracking-tight sm:text-6xl md:text-7xl text-gray-900 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100 leading-[1.15]">
            Authentic Qur'an Education <br />
            <span className="text-primary">for All Ages</span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-200 mx-auto text-lg text-gray-600 md:text-xl/relaxed leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Join thousands of students worldwide in learning the Holy Qur'an
            with proper Tajweed, guided by qualified teachers in personalized
            one-to-one classes.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 w-full pt-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 text-lg rounded-md shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 min-w-50"
            >
              <GraduationCap className="mr-2 h-5 w-5" /> Enroll Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border border-gray-200 text-gray-700 hover:bg-gray-50 h-14 px-8 text-lg rounded-md bg-white transition-all hover:-translate-y-1 min-w-50"
            >
              <BookOpen className="mr-2 h-5 w-5" /> Free Trial Class
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { number: "1000+", label: "Students Enrolled" },
              { number: "50+", label: "Qualified Teachers" },
              { number: "15+", label: "Countries Served" },
              { number: "5000+", label: "Classes Completed" },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center space-y-3 group cursor-default"
              >
                <span className="text-4xl md:text-5xl font-extrabold text-primary font-heading tracking-tight group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </span>
                <span className="text-sm md:text-base text-gray-500 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="w-full py-24 bg-gray-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-heading font-bold text-gray-900 sm:text-4xl md:text-5xl">
              Why Choose Us?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We provide a supportive and professional environment for learning
              the Qur'an, tailored to your individual needs.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, index) => (
              <Card
                key={index}
                className="border-none shadow-sm bg-white hover:shadow-xl transition-all duration-300 rounded-xl group"
              >
                <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
                  <div className="h-16 w-16 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-2 transition-transform group-hover:scale-110 duration-300 ring-1 ring-primary/10 group-hover:bg-primary/10">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading font-bold text-xl text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses Preview */}
      <section className="w-full py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-bold text-gray-900 sm:text-4xl md:text-5xl">
                Popular Courses
              </h2>
              <p className="text-gray-600 text-lg max-w-xl">
                Start with the basics or advance your recitation with our
                structured curriculum
              </p>
            </div>
            <Link to="/courses">
              <Button
                variant="ghost"
                className="hidden sm:flex items-center gap-2 text-primary hover:bg-primary/5 font-semibold group rounded-full px-6"
              >
                View All Courses{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {COURSES.slice(0, 3).map((course, i) => (
              <div
                key={course.id}
                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-2xl transition-all duration-500"
              >
                <div className="p-8 space-y-6 h-full flex flex-col">
                  <div className="flex justify-between items-start">
                    <div className="h-14 w-14 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform duration-500">
                      {i === 0 ? (
                        <img
                          src={qaidaImage}
                          className="w-10 h-10 object-contain"
                        />
                      ) : i === 1 ? (
                        <img
                          src={quranImage}
                          className="w-10 h-10 object-contain"
                        />
                      ) : (
                        <BookOpen className="h-7 w-7" />
                      )}
                    </div>
                    <span className="inline-flex items-center rounded-full bg-primary/5 px-3 py-1 text-xs font-bold text-primary tracking-wide uppercase">
                      {course.type}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold font-heading text-gray-900 group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-auto border-t border-gray-100 flex items-center justify-between">
                    <span className="flex items-center text-gray-500 font-medium text-sm">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      {course.duration}
                    </span>
                    <Link to={`/courses`}>
                      <Button
                        size="sm"
                        className="rounded-full bg-primary text-white hover:bg-primary/90 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg shadow-primary/20"
                      >
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center sm:hidden">
            <Link to="/courses">
              <Button className="w-full" size="lg">
                View All Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Student Corner Grid */}
      <section className="w-full py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
              Student Corner
            </h2>
            <p className="text-gray-600 text-lg">
              Interactive tools and resources for our students
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 max-w-5xl mx-auto">
            <Link
              to="/ask"
              className="group relative overflow-hidden rounded-2xl bg-white p-8 hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="p-4 rounded-full bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform">
                  <MessageCircle className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">
                    Ask a Question
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Get answers from qualified teachers
                  </p>
                </div>
              </div>
            </Link>

            <Link
              to="/quiz"
              className="group relative overflow-hidden rounded-2xl bg-white p-8 hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="p-4 rounded-full bg-purple-50 text-purple-600 group-hover:scale-110 transition-transform">
                  <Trophy className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">
                    Latest Quiz
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Test your knowledge & win prizes
                  </p>
                </div>
              </div>
            </Link>

            <Link
              to="/gallery"
              className="group relative overflow-hidden rounded-2xl bg-white p-8 hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="p-4 rounded-full bg-green-50 text-green-600 group-hover:scale-110 transition-transform">
                  <PlayCircle className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">
                    Student Recitations
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Watch our students recite
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full py-24 bg-primary relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `url(${patternBg})` }}
        ></div>
        <div className="container mx-auto relative z-10 px-4 md:px-6 text-center">
          <h2 className="text-3xl font-heading font-bold sm:text-4xl md:text-5xl text-white mb-6">
            Ready to Start Learning?
          </h2>
          <p className="max-w-2xl mx-auto text-xl text-primary-foreground/90 mb-10">
            Join our community today and begin your journey with the Holy
            Qur'an.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-bold h-14 px-8 text-lg rounded-md shadow-lg shadow-black/10 transition-transform hover:-translate-y-1"
            >
              Get Started Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
