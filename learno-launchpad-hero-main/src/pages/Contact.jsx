import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Mail,
  MessageCircle,
  Video,
  Phone,
  Send,
  HelpCircle,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      description: "Get detailed responses within 24 hours",
      action: "Send Email",
      color: "from-blue-500 to-cyan-500",
      href: "mailto:support@mysaathi.org",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Instant help from our support team",
      action: "Start Chat",
      color: "from-purple-500 to-pink-500",
      href: "#chat",
    },
    {
      icon: Video,
      title: "Video Call",
      description: "Schedule a one-on-one session",
      action: "Book Session",
      color: "from-orange-500 to-red-500",
      href: "#video",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Call us Monday-Friday, 9 AM - 6 PM",
      action: "Call Now",
      color: "from-green-500 to-emerald-500",
      href: "tel:+1234567890",
    },
  ];

  const faqs = [
    {
      question: "How do I sign up for a course?",
      answer: "You can browse our courses on the homepage and click 'Learn More' on any course card. Then, create a free account or log in to enroll. All courses are free to start!",
    },
    {
      question: "Are the courses accessible for screen reader users?",
      answer: "Yes! All our courses are designed with accessibility in mind. We support NVDA, JAWS, VoiceOver, and TalkBack. Visit our Accessibility page to customize your experience.",
    },
    {
      question: "Do you offer sign language interpretation?",
      answer: "Yes, we provide sign language interpretation for live sessions. You can request an interpreter when booking a mentoring session or video call support.",
    },
    {
      question: "How can I track my learning progress?",
      answer: "Once you're logged in, visit your Progress Dashboard to see completed lessons, earned badges, learning hours, and downloadable certificates.",
    },
    {
      question: "Can I volunteer as a teacher or interpreter?",
      answer: "Absolutely! We're always looking for passionate educators and interpreters. Visit our Careers/Volunteer page to learn more and apply.",
    },
    {
      question: "Is there a mobile app?",
      answer: "Currently, our platform is fully responsive and works great on mobile browsers. We're working on native apps for iOS and Android - stay tuned!",
    },
    {
      question: "How do I reset my password?",
      answer: "Click 'Login' in the top right, then click 'Forgot Password' on the login page. You'll receive an email with instructions to reset your password.",
    },
    {
      question: "Are courses available in multiple languages?",
      answer: "We're expanding our language support! Currently, courses are available in English, Hindi, and several regional languages. More languages are coming soon.",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 pt-16">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
        
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <Badge className="mb-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">
              <Sparkles className="h-3.5 w-3.5 mr-2" />
              We're Here to Help
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black leading-tight bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Get in Touch
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Have questions? Need support? Our team is ready to help you on your learning journey.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="relative py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method) => (
              <Card
                key={method.title}
                className="group border-2 border-slate-200/50 bg-white hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 rounded-2xl overflow-hidden cursor-pointer"
              >
                <CardHeader className="p-6 text-center">
                  <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <method.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900">{method.title}</CardTitle>
                  <CardDescription className="text-slate-600 mt-2">{method.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <Button
                    className={`w-full bg-gradient-to-r ${method.color} hover:opacity-90 text-white rounded-xl h-11 font-semibold shadow-lg hover:shadow-xl transition-all`}
                    onClick={() => window.location.href = method.href}
                  >
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="relative py-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <Card className="border-2 border-blue-200/50 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 shadow-2xl shadow-blue-500/10 rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
              <CardTitle className="text-3xl font-bold flex items-center gap-3">
                <Send className="h-8 w-8" />
                Send Us a Message
              </CardTitle>
              <CardDescription className="text-blue-100 text-base mt-2">
                Fill out the form below and we'll get back to you as soon as possible
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-900 font-semibold">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-900 font-semibold">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-slate-900 font-semibold">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="What's this about?"
                    className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-slate-900 font-semibold">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us how we can help..."
                    className="min-h-[150px] rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Send Message
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-16 bg-gradient-to-br from-slate-100 to-blue-100/50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <HelpCircle className="h-6 w-6 text-blue-600" />
              <Badge className="px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">
                Frequently Asked Questions
              </Badge>
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Common Questions</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Find quick answers to the most common questions about My Saathi
            </p>
          </div>
          <Card className="border-2 border-blue-200 bg-white/90 shadow-xl rounded-3xl overflow-hidden">
            <CardContent className="p-8">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-200 last:border-0">
                    <AccordionTrigger className="text-left font-semibold text-slate-900 hover:text-blue-600 py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Response Time Info */}
      <section className="relative py-12">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl">
              <CardContent className="p-6 text-center">
                <Clock className="h-10 w-10 text-green-600 mx-auto mb-3" />
                <h3 className="font-bold text-slate-900 mb-2">Response Time</h3>
                <p className="text-sm text-slate-600">We typically respond within 24 hours</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl">
              <CardContent className="p-6 text-center">
                <CheckCircle2 className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                <h3 className="font-bold text-slate-900 mb-2">Support Hours</h3>
                <p className="text-sm text-slate-600">Monday - Friday, 9 AM - 6 PM IST</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
              <CardContent className="p-6 text-center">
                <MessageCircle className="h-10 w-10 text-purple-600 mx-auto mb-3" />
                <h3 className="font-bold text-slate-900 mb-2">Languages</h3>
                <p className="text-sm text-slate-600">Support available in multiple languages</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;

