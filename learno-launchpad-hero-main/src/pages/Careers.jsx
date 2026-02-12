import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  HeartHandshake,
  Users,
  Languages,
  GraduationCap,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  MapPin,
  Briefcase,
} from "lucide-react";

const Careers = () => {
  const roles = [
    {
      title: "Sign Language Interpreter",
      type: "Volunteer / Part-time",
      location: "Remote / On-site",
      description: "Provide real-time sign language interpretation for live sessions, webinars, and video content. Help bridge communication gaps and make learning accessible.",
      requirements: [
        "Fluent in Indian Sign Language (ISL) or regional sign languages",
        "Experience with educational settings preferred",
        "Strong communication skills",
        "Flexible schedule for live sessions",
      ],
      icon: Languages,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Subject Matter Expert / Teacher",
      type: "Volunteer / Part-time",
      location: "Remote",
      description: "Design and deliver engaging course content. Create lesson plans, develop interactive activities, and mentor students in your area of expertise.",
      requirements: [
        "Background in education or subject expertise",
        "Passion for inclusive learning",
        "Experience with curriculum design",
        "Commitment to accessibility principles",
      ],
      icon: GraduationCap,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Community Coordinator",
      type: "Volunteer / Part-time",
      location: "Hybrid",
      description: "Build and nurture learning communities. Organize events, facilitate discussions, and support students and families in their learning journey.",
      requirements: [
        "Strong organizational skills",
        "Experience with community building",
        "Excellent interpersonal skills",
        "Bilingual or multilingual preferred",
      ],
      icon: Users,
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Content Creator / Video Editor",
      type: "Volunteer / Part-time",
      location: "Remote",
      description: "Create accessible educational videos with captions, audio descriptions, and sign language integration. Help bring learning to life visually.",
      requirements: [
        "Video editing skills",
        "Understanding of accessibility standards",
        "Creative storytelling ability",
        "Attention to detail",
      ],
      icon: HeartHandshake,
      color: "from-green-500 to-emerald-500",
    },
  ];

  const benefits = [
    {
      title: "Make a Real Impact",
      description: "Directly contribute to making education accessible for thousands of learners",
      icon: HeartHandshake,
    },
    {
      title: "Flexible Schedule",
      description: "Volunteer on your own time, whether it's a few hours a week or more",
      icon: Clock,
    },
    {
      title: "Skill Development",
      description: "Gain experience in inclusive education, accessibility, and community building",
      icon: GraduationCap,
    },
    {
      title: "Community Connection",
      description: "Join a passionate team of educators, interpreters, and advocates",
      icon: Users,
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
              Join Our Mission
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black leading-tight bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Careers & Volunteering
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Be part of a movement that's transforming education. Whether you're a teacher, interpreter, or passionate advocate, there's a place for you here.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Join My Saathi?</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Be part of something meaningful and make a lasting difference in learners' lives
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <Card
                key={benefit.title}
                className="border-2 border-slate-200/50 bg-white hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 rounded-2xl"
              >
                <CardHeader className="p-6 text-center">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 text-center">
                  <p className="text-slate-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="relative py-16 bg-gradient-to-br from-slate-100 to-blue-100/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Open Positions</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We're looking for passionate individuals to join our team
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {roles.map((role, index) => (
              <Card
                key={index}
                className="group border-2 border-slate-200/50 bg-white hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 rounded-2xl overflow-hidden"
              >
                <CardHeader className="p-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <role.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl font-bold text-slate-900 mb-2">{role.title}</CardTitle>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline" className="border-blue-200 text-blue-700">
                          <Briefcase className="h-3.5 w-3.5 mr-1" />
                          {role.type}
                        </Badge>
                        <Badge variant="outline" className="border-purple-200 text-purple-700">
                          <MapPin className="h-3.5 w-3.5 mr-1" />
                          {role.location}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-slate-600 text-base mb-6">
                    {role.description}
                  </CardDescription>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-900">Requirements:</h4>
                    <ul className="space-y-2">
                      {role.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-start gap-2 text-slate-600">
                          <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <Button
                    className={`w-full bg-gradient-to-r ${role.color} hover:opacity-90 text-white rounded-xl h-12 font-semibold shadow-lg hover:shadow-xl transition-all`}
                  >
                    Apply Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <Card className="border-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-12 text-center">
              <HeartHandshake className="h-16 w-16 mx-auto mb-6 text-white/90" />
              <h2 className="text-4xl font-black mb-4">Ready to Make a Difference?</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Even if you don't see a perfect match above, we'd love to hear from you. Every skill and perspective makes our community stronger.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl h-12 px-8 font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  General Application
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 rounded-xl h-12 px-8 font-semibold"
                >
                  Contact Us
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default Careers;

