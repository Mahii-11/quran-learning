import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Card, CardContent } from "../components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import patternBg from "../assets/bg.png";

export default function Contact() {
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
            Contact Us
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            We are here to help you start your journey. Reach out to us for any
            queries or enrollment assistance
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16 -mt-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6 lg:col-span-1">
            <Card className="bg-white shadow-lg border-none">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Call / WhatsApp</h3>
                  <p className="text-muted-foreground">+1 234 567 890</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Available 24/7
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-none">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email Us</h3>
                  <p className="text-muted-foreground">info@quranacademy.com</p>
                  <p className="text-muted-foreground">
                    admissions@quranacademy.com
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-none">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Location</h3>
                  <p className="text-muted-foreground">
                    123 Islamic Center Dr,
                    <br />
                    New York, NY 10001
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 shadow-xl border-none">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold font-heading text-primary mb-6">
                Send us a Message
              </h2>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 234 567 890" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Course Inquiry" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="How can we help you?"
                    className="min-h-37.5"
                  />
                </div>

                <Button className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-12">
                  <Send className="mr-2 h-4 w-4" /> Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
