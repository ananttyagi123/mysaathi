import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GraduationCap, Handshake, Users, Trophy, Target, Rocket } from "lucide-react";

const About = () => {
  const stats = [
    { label: "Learning circles", value: "120+", icon: Users },
    { label: "Community projects", value: "310", icon: Handshake },
    { label: "Micro courses", value: "95", icon: GraduationCap },
    { label: "Celebrated milestones", value: "5K+", icon: Trophy },
  ];

  const values = [
    {
      title: "Accessibility First",
      description:
        "Design that includes everyone. We craft learning experiences that are intuitive, visual, and language-inclusive.",
      icon: Target,
    },
    {
      title: "Community Driven",
      description:
        "We build with our learners. Feedback loops, open collaboration, and real-world problems guide our roadmap.",
      icon: Handshake,
    },
    {
      title: "Innovation at Core",
      description:
        "3D visualizations, interactive modules, and modern tooling to make learning enjoyable and effective.",
      icon: Rocket,
    },
  ];

  const team = [
    { name: "Aarya Gupta", role: "Product Lead" },
    { name: "Rohan Mehta", role: "Engineering" },
    { name: "Sara Ali", role: "Curriculum" },
    { name: "Daniel Lee", role: "Design" },
  ];

  return (
    <main className="min-h-screen bg-[#fef9f5] pt-16 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_900px_at_10%_-100px,rgba(253,186,116,0.18),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_820px_at_90%_-120px,rgba(165,180,252,0.16),transparent)]" />
      </div>

      <Navbar />

      <section className="relative py-16">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
            <div className="space-y-8">
              <Badge className="w-fit rounded-full bg-[#fee2e2] text-[#b91c1c]" variant="secondary">
                Why we’re here
              </Badge>
              <div className="space-y-4">
                <h1 className="text-4xl md:text-[3rem] font-black leading-tight text-[#0f172a]">
                  A learning space built from real conversations with families, teachers, and children.
                </h1>
                <p className="text-lg text-slate-600">
                  My Saathi began as a living room project to help a small group of deaf students access sign-first
                  stories. Since then, every feature, visual, and mentoring ritual has been shaped by listening sessions,
                  classroom observations, and shared meals with caregivers.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="rounded-xl bg-[#111827] hover:bg-[#111827]/90">
                  Explore courses
                </Button>
                <Button size="lg" variant="outline" className="rounded-xl border-[#111827]/20 text-[#111827]">
                  Join our circles
                </Button>
              </div>
            </div>

            <Card className="border-[#fecdd3]/70 bg-white/80 backdrop-blur rounded-3xl">
              <CardHeader className="space-y-4">
                <CardTitle className="flex items-center gap-2 text-[#0f172a]">
                  <GraduationCap className="h-5 w-5 text-[#f97316]" />
                  Our footprint so far
                </CardTitle>
                <p className="text-sm text-slate-500">
                  These numbers reflect the faces we know, the WhatsApp groups we check in with, and the weekend sessions
                  we facilitate.
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border border-[#fef3c7] bg-[#fffbeb] p-4 text-left hover:shadow-[0_18px_48px_-38px_rgba(15,23,42,0.6)] transition-shadow"
                    >
                      <s.icon className="h-5 w-5 text-[#f97316] mb-2" />
                      <div className="text-2xl font-semibold text-[#0f172a]">{s.value}</div>
                      <div className="text-xs text-slate-600">{s.label}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="relative py-12">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <h2 className="text-3xl font-bold text-center mb-2 text-[#0f172a]">How we make decisions</h2>
          <p className="text-slate-600 text-center mb-10 max-w-2xl mx-auto">
            We keep sticky notes from student interviews and voice memos from parents close to our desks. This is what
            guides our daily work.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v) => (
              <Card key={v.title} className="rounded-3xl border border-[#e2e8f0] bg-white/80 backdrop-blur hover:shadow-[0_24px_60px_-48px_rgba(15,23,42,0.7)] transition-shadow">
                <CardHeader className="flex flex-col items-start gap-3">
                  <div className="h-11 w-11 rounded-full bg-[#ede9fe] flex items-center justify-center">
                    <v.icon className="h-6 w-6 text-[#7c3aed]" />
                  </div>
                  <CardTitle className="text-lg text-[#0f172a]">{v.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600">{v.description}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-12">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <h2 className="text-3xl font-bold text-center mb-2 text-[#0f172a]">Meet our core crew</h2>
          <p className="text-slate-600 text-center mb-10 max-w-2xl mx-auto">
            We are educators, designers, siblings of learners, and community organizers. Our team rotates into schools
            and home visits every quarter to stay grounded.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <Card key={member.name} className="text-center border border-[#fecdd3]/60 bg-white/75 backdrop-blur rounded-3xl">
                <CardContent className="pt-6">
                  <div className="h-16 w-16 rounded-full mx-auto mb-3 bg-gradient-to-br from-[#f97316]/30 to-[#93c5fd]/30 border border-white shadow-sm" />
                  <div className="font-semibold text-[#0f172a]">{member.name}</div>
                  <div className="text-xs text-slate-600">{member.role}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;


