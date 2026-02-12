import Navbar from "@/components/Navbar";
import Scene3D from "@/components/Scene3D";
import CourseCard from "@/components/CourseCard";
import ReviewCard from "@/components/ReviewCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Search,
  Languages,
  Rocket,
  BookOpen,
  Calculator,
  ShieldCheck,
  GraduationCap,
  Palette,
  Heart,
  Laptop,
  Globe,
  Users,
  Brain,
  Award,
  CalendarCheck,
  MessageCircleHeart,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const Index = () => {
  const courses = [
    {
      title: "Sign Language Basics",
      description: "Learn finger-spelling, basic signs, and everyday communication using 3D hand models",
      icon: Languages,
    },
    {
      title: "Early Science",
      description: "Explore simple science concepts like plants, animals, weather, and solar system with 3D visuals",
      icon: Rocket,
    },
    {
      title: "Moral Story Learning",
      description: "Experience animated stories that teach values like sharing, honesty, friendship, and safety",
      icon: BookOpen,
    },
    {
      title: "Basic Mathematics",
      description: "Master numbers, shapes, addition, subtraction, and fractions using 3D objects and animations",
      icon: Calculator,
    },
    {
      title: "Real-Life Skills",
      description: "Learn practical skills through daily-life situations with interactive 3D scenes",
      icon: ShieldCheck,
    },
    {
      title: "English Vocabulary",
      description: "Build English language skills with words, sentences, and reading using 3D models",
      icon: GraduationCap,
    },
    {
      title: "Art & Creativity",
      description: "Explore drawing, colors, shapes, and crafts with step-by-step 3D demonstrations",
      icon: Palette,
    },
    {
      title: "Emotional Learning",
      description: "Recognize and express emotions using 3D animated faces and interactive situations",
      icon: Heart,
    },
    {
      title: "Technology Basics",
      description: "Learn computers, typing, internet safety, and simple coding through visual lessons",
      icon: Laptop,
    },
    {
      title: "Environment & Geography",
      description: "Discover maps, landforms, and environmental care using interactive 3D landscapes",
      icon: Globe,
    },
  ];

  const highlights = [
    {
      title: "Inclusive by design",
      description: "Sign-first interface, voiceover support, and visual cues so every learner feels seen.",
      icon: Users,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Cognitive science backed",
      description: "Micro-learning, spaced repetition, and story-driven scenarios crafted by experts.",
      icon: Brain,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Gamified progress",
      description: "XP, badges, and friendly challenges keep motivation high across the journey.",
      icon: Award,
      color: "from-orange-500 to-red-500",
    },
  ];

  const stats = [
    { label: "Learners reached", value: "52K+", footnote: "across 48 communities", color: "from-blue-500 to-cyan-500" },
    { label: "Learning circles hosted", value: "1.6K", footnote: "weekly meetups and workshops", color: "from-purple-500 to-pink-500" },
    { label: "Completion uplift", value: "3.2x", footnote: "vs traditional courses", color: "from-orange-500 to-red-500" },
    { label: "Mentors active", value: "850+", footnote: "educators, parents, and volunteers", color: "from-green-500 to-emerald-500" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 pt-16 relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent opacity-60" />
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
            <div className="space-y-8">
              <Badge className="mb-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">
                <Sparkles className="h-3.5 w-3.5 mr-2" />
                Welcome to the next chapter
              </Badge>
              <div>
                <h1 className="text-5xl md:text-6xl font-black leading-tight bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                  Human-centered learning that meets you where you are.
                </h1>
                <p className="mt-6 text-xl text-slate-600 max-w-xl">
                  My Saathi blends warm community support, expressive visuals, and small wins that build confidence.
                  Every module is co-created with students, parents, and educators who know the journey first-hand.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="h-12 px-8 text-base bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Explore learning circles
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 text-base border-2 border-slate-300 text-slate-700 hover:bg-slate-50 rounded-xl font-semibold"
                >
                  Meet our mentors
                </Button>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {highlights.map((item) => (
                  <Card
                    key={item.title}
                    className="group border-2 border-slate-200/50 bg-white hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 rounded-2xl"
                  >
                    <CardHeader className="pb-2 flex flex-row items-start gap-3">
                      <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <item.icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-base font-bold text-slate-900">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 text-sm text-slate-600">{item.description}</CardContent>
                  </Card>
                ))}
              </div>
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl border-2 border-dashed border-blue-200/50 pointer-events-none" />
                <div className="flex flex-col lg:flex-row lg:items-center gap-4 p-6 rounded-2xl bg-white/90 backdrop-blur border-2 border-blue-100/50 shadow-xl">
                  <div className="flex-1 flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
                      <Search className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-slate-900">Find the perfect program</p>
                      <p className="text-xs text-slate-600">Search by accessibility needs, learning goals, or academic level.</p>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-3">
                    <Input
                      placeholder="Try 'visual maths' or 'story-based English'…"
                      className="h-11 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                    <Button
                      className="h-11 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all"
                      variant="secondary"
                    >
                      Search
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <div className="absolute -inset-6 rounded-[48px] bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl opacity-70 pointer-events-none" />
              <Scene3D />
              <div className="absolute bottom-6 left-1/2 flex w-[min(320px,90%)] -translate-x-1/2 flex-col gap-3 rounded-2xl border-2 border-blue-200/50 bg-white/95 backdrop-blur p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
                    <CalendarCheck className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">This week's spotlight</p>
                    <p className="text-xs text-slate-600">Visual maths lab · Family storytelling · Community meet</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600 bg-blue-50/50 rounded-lg p-2">
                  <MessageCircleHeart className="mt-0.5 h-4 w-4 text-blue-600" />
                  <span>"Anika explained fractions using chapati slices today—we're framing her doodles!"</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative pb-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="group border-2 border-slate-200/50 bg-white hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 rounded-2xl overflow-hidden"
              >
                <CardContent className="p-6">
                  <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{stat.label}</p>
                  <p className="text-3xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="mt-2 text-xs text-slate-500">{stat.footnote}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="relative py-20" id="courses">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-white to-purple-50/30" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_900px_at_50%_-20%,rgba(59,130,246,0.12),transparent)]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge className="mb-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">
              Learning journeys
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-4">
              Programs co-created with families and educators
            </h2>
            <p className="text-lg text-slate-600">
              We stay close to classrooms, home study tables, and community centers so the lessons feel relevant and
              doable—even on busy days.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <div
                key={course.title}
                className="opacity-0 animate-card-enter"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <CourseCard {...course} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-pink-50/50 via-white to-purple-50/30" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_600px_at_50%_30%,rgba(236,72,153,0.15),transparent)]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="mb-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white border-0">
              Voices from our circle
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-slate-900 via-pink-900 to-rose-900 bg-clip-text text-transparent mb-4">
              Stories shared over chai and video calls
            </h2>
            <p className="text-lg text-slate-600">
              We gather feedback in parent groups, WhatsApp voice notes, and student diaries—because lived experience
              guides every iteration.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ReviewCard
              name="David Chen"
              role="Full Stack Developer"
              rating={5}
              review="The interactive learning experience and hands-on projects helped me land my dream job as a frontend developer. Highly recommended!"
            />
            <ReviewCard
              name="Emily Parker"
              role="Data Scientist"
              rating={5}
              review="The data science course content is extremely well-structured. The practical exercises and real-world datasets made learning engaging."
            />
            <ReviewCard
              name="James Wilson"
              role="UX Designer"
              rating={4}
              review="Great platform for learning design! The community feedback and expert guidance helped me improve my design skills significantly."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative pb-24">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <Card className="border-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-2xl rounded-3xl overflow-hidden">
            <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.25),transparent_70%)] opacity-80" />
            <CardContent className="relative p-12 md:p-16">
              <div className="grid md:grid-cols-[1.5fr_1fr] gap-10 items-center">
                <div className="space-y-6">
                  <Badge className="bg-white/20 text-white border-0 px-4 py-1.5 rounded-full">
                    Ready to take the next step?
                  </Badge>
                  <h3 className="text-4xl md:text-5xl font-black leading-tight">
                    We start with a conversation, not a signup form.
                  </h3>
                  <p className="text-xl text-blue-100">
                    Tell us about your learner's curiosity, challenges, and support network. We'll co-design a rhythm that
                    fits your family.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="h-12 px-8 text-base bg-white text-blue-600 hover:bg-blue-50 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    Schedule a call
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 px-8 text-base border-2 border-white/30 text-white hover:bg-white/10 rounded-xl font-semibold"
                  >
                    Download info pack
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default Index;
