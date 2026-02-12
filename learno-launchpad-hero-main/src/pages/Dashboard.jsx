import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Trophy,
  BookOpen,
  Clock,
  Award,
  CheckCircle2,
  Download,
  TrendingUp,
  Sparkles,
  Star,
  Target,
  Calendar,
} from "lucide-react";

const Dashboard = () => {
  const stats = [
    { label: "Total Learning Hours", value: "142", icon: Clock, color: "from-blue-500 to-cyan-500", progress: 85 },
    { label: "Courses Completed", value: "8", icon: BookOpen, color: "from-purple-500 to-pink-500", progress: 67 },
    { label: "Badges Earned", value: "12", icon: Award, color: "from-orange-500 to-red-500", progress: 60 },
    { label: "Current Streak", value: "15 days", icon: TrendingUp, color: "from-green-500 to-emerald-500", progress: 100 },
  ];

  const badges = [
    { name: "First Steps", description: "Completed your first lesson", icon: "🎯", earned: true, date: "Jan 15, 2024" },
    { name: "Week Warrior", description: "7-day learning streak", icon: "🔥", earned: true, date: "Feb 1, 2024" },
    { name: "Math Master", description: "Completed Basic Mathematics", icon: "📐", earned: true, date: "Feb 10, 2024" },
    { name: "Language Learner", description: "Completed Sign Language Basics", icon: "✋", earned: true, date: "Feb 20, 2024" },
    { name: "Science Explorer", description: "Completed Early Science", icon: "🔬", earned: true, date: "Mar 1, 2024" },
    { name: "Story Teller", description: "Completed Moral Story Learning", icon: "📚", earned: true, date: "Mar 5, 2024" },
    { name: "Art Creator", description: "Completed Art & Creativity", icon: "🎨", earned: false, date: null },
    { name: "Tech Wizard", description: "Completed Technology Basics", icon: "💻", earned: false, date: null },
    { name: "Geography Guru", description: "Completed Environment & Geography", icon: "🌍", earned: false, date: null },
  ];

  const courses = [
    {
      title: "Sign Language Basics",
      progress: 100,
      lessonsCompleted: 24,
      totalLessons: 24,
      status: "completed",
      lastAccessed: "2 days ago",
      certificate: true,
    },
    {
      title: "Basic Mathematics",
      progress: 100,
      lessonsCompleted: 30,
      totalLessons: 30,
      status: "completed",
      lastAccessed: "5 days ago",
      certificate: true,
    },
    {
      title: "Early Science",
      progress: 87,
      lessonsCompleted: 26,
      totalLessons: 30,
      status: "in-progress",
      lastAccessed: "1 hour ago",
      certificate: false,
    },
    {
      title: "Moral Story Learning",
      progress: 65,
      lessonsCompleted: 13,
      totalLessons: 20,
      status: "in-progress",
      lastAccessed: "3 days ago",
      certificate: false,
    },
    {
      title: "English Vocabulary",
      progress: 40,
      lessonsCompleted: 8,
      totalLessons: 20,
      status: "in-progress",
      lastAccessed: "1 week ago",
      certificate: false,
    },
    {
      title: "Art & Creativity",
      progress: 0,
      lessonsCompleted: 0,
      totalLessons: 25,
      status: "not-started",
      lastAccessed: "Never",
      certificate: false,
    },
  ];

  const certificates = [
    {
      title: "Sign Language Basics",
      issuedDate: "February 20, 2024",
      certificateId: "MS-SLB-2024-001",
      icon: Trophy,
    },
    {
      title: "Basic Mathematics",
      issuedDate: "March 5, 2024",
      certificateId: "MS-MATH-2024-001",
      icon: Award,
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 pt-16">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10" />
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Badge className="mb-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">
                <Sparkles className="h-3.5 w-3.5 mr-2" />
                Your Learning Journey
              </Badge>
              <h1 className="text-4xl md:text-5xl font-black leading-tight bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                Progress Dashboard
              </h1>
              <p className="text-lg text-slate-600 mt-2">Track your achievements and keep learning</p>
            </div>
            <Avatar className="h-20 w-20 border-4 border-white shadow-xl">
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-2xl font-bold">
                JD
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="border-2 border-slate-200/50 bg-white hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 rounded-2xl overflow-hidden"
              >
                <CardHeader className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                    {stat.progress < 100 && (
                      <Badge variant="outline" className="border-blue-200 text-blue-700">
                        {stat.progress}%
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-3xl font-black text-slate-900 mb-1">{stat.value}</CardTitle>
                  <CardDescription className="text-slate-600">{stat.label}</CardDescription>
                  {stat.progress < 100 && (
                    <Progress value={stat.progress} className="mt-4 h-2" />
                  )}
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Progress */}
      <section className="relative py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">My Courses</h2>
              <p className="text-slate-600">Continue your learning journey</p>
            </div>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl">
              Browse Courses
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <Card
                key={index}
                className={`border-2 ${
                  course.status === "completed"
                    ? "border-green-200 bg-gradient-to-br from-green-50 to-emerald-50"
                    : course.status === "in-progress"
                    ? "border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50"
                    : "border-slate-200 bg-white"
                } hover:shadow-2xl transition-all duration-300 rounded-2xl overflow-hidden`}
              >
                <CardHeader className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <CardTitle className="text-xl font-bold text-slate-900 mb-2">{course.title}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          {course.lessonsCompleted}/{course.totalLessons} lessons
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {course.lastAccessed}
                        </span>
                      </div>
                    </div>
                    {course.status === "completed" && (
                      <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-700">Progress</span>
                      <span className="font-bold text-slate-900">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-3" />
                  </div>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="flex gap-3">
                    <Button
                      variant={course.status === "completed" ? "outline" : "default"}
                      className={`flex-1 rounded-xl h-10 ${
                        course.status === "completed"
                          ? "border-green-300 text-green-700 hover:bg-green-50"
                          : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90"
                      }`}
                    >
                      {course.status === "completed" ? "Review" : course.status === "in-progress" ? "Continue" : "Start"}
                    </Button>
                    {course.certificate && (
                      <Button variant="outline" className="rounded-xl h-10 border-blue-300 text-blue-700 hover:bg-blue-50">
                        <Download className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Badges Section */}
      <section className="relative py-12 bg-gradient-to-br from-slate-100 to-blue-100/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Achievements & Badges</h2>
              <p className="text-slate-600">Celebrate your learning milestones</p>
            </div>
            <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 px-4 py-1.5">
              {badges.filter(b => b.earned).length} / {badges.length} Earned
            </Badge>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {badges.map((badge, index) => (
              <Card
                key={index}
                className={`border-2 ${
                  badge.earned
                    ? "border-orange-200 bg-gradient-to-br from-orange-50 to-yellow-50 hover:shadow-xl"
                    : "border-slate-200 bg-white/50 opacity-60"
                } transition-all duration-300 rounded-2xl overflow-hidden text-center cursor-pointer hover:scale-105`}
              >
                <CardHeader className="p-6">
                  <div className={`text-6xl mb-4 ${badge.earned ? "" : "grayscale opacity-50"}`}>
                    {badge.icon}
                  </div>
                  <CardTitle className={`text-lg font-bold ${badge.earned ? "text-slate-900" : "text-slate-500"}`}>
                    {badge.name}
                  </CardTitle>
                  <CardDescription className={`text-sm ${badge.earned ? "text-slate-600" : "text-slate-400"}`}>
                    {badge.description}
                  </CardDescription>
                  {badge.earned && badge.date && (
                    <div className="mt-4 pt-4 border-t border-orange-200">
                      <div className="flex items-center justify-center gap-2 text-xs text-slate-600">
                        <Calendar className="h-3.5 w-3.5" />
                        {badge.date}
                      </div>
                    </div>
                  )}
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="relative py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Certificates</h2>
              <p className="text-slate-600">Download your course completion certificates</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {certificates.map((cert, index) => (
              <Card
                key={index}
                className="border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 hover:shadow-2xl transition-all duration-300 rounded-2xl overflow-hidden"
              >
                <CardHeader className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                      <cert.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl font-bold text-slate-900 mb-2">{cert.title}</CardTitle>
                      <div className="space-y-2 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Issued: {cert.issuedDate}
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          ID: {cert.certificateId}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <Button
                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white rounded-xl h-12 font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download Certificate
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Streak CTA */}
      <section className="relative py-12">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <Card className="border-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-12 text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Star className="h-12 w-12 text-yellow-300" />
                <div className="text-left">
                  <div className="text-5xl font-black">15</div>
                  <div className="text-xl text-blue-100">Day Learning Streak!</div>
                </div>
              </div>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Keep the momentum going! Your daily learning habit is building something amazing.
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl h-12 px-8 font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Continue Learning
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;

