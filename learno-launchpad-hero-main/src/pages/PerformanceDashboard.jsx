import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  Trophy,
  TrendingUp,
  Users,
  Target,
  Award,
  BarChart3,
  Sparkles,
  Medal,
} from "lucide-react";

// Mock data: student rankings and progress (replace with API later)
const MOCK_STUDENTS = [
  { id: "1", name: "Priya Sharma", score: 94, progress: 92, coursesCompleted: 8, rank: 1, avatar: "PS" },
  { id: "2", name: "Arjun Patel", score: 91, progress: 88, coursesCompleted: 7, rank: 2, avatar: "AP" },
  { id: "3", name: "Ananya Singh", score: 89, progress: 85, coursesCompleted: 7, rank: 3, avatar: "AS" },
  { id: "4", name: "Rohan Verma", score: 87, progress: 82, coursesCompleted: 6, rank: 4, avatar: "RV" },
  { id: "5", name: "Sneha Reddy", score: 85, progress: 79, coursesCompleted: 6, rank: 5, avatar: "SR" },
  { id: "6", name: "Vikram Kumar", score: 82, progress: 75, coursesCompleted: 5, rank: 6, avatar: "VK" },
  { id: "7", name: "Kavya Nair", score: 80, progress: 72, coursesCompleted: 5, rank: 7, avatar: "KN" },
  { id: "8", name: "Rahul Gupta", score: 78, progress: 68, coursesCompleted: 4, rank: 8, avatar: "RG" },
];

// Weekly progress trend (mock - can be driven by Weekly Report data later)
const MOCK_PROGRESS_DATA = [
  { week: "Week 1", score: 72, completed: 2 },
  { week: "Week 2", score: 75, completed: 3 },
  { week: "Week 3", score: 78, completed: 4 },
  { week: "Week 4", score: 82, completed: 5 },
  { week: "Week 5", score: 85, completed: 6 },
  { week: "Week 6", score: 88, completed: 7 },
  { week: "Week 7", score: 90, completed: 8 },
  { week: "Week 8", score: 92, completed: 8 },
];

// Score distribution for bar chart
const MOCK_SCORE_DISTRIBUTION = [
  { range: "90-100", students: 3, label: "Excellent" },
  { range: "80-89", students: 4, label: "Good" },
  { range: "70-79", students: 6, label: "Average" },
  { range: "60-69", students: 3, label: "Needs improvement" },
  { range: "50-59", students: 1, label: "Below average" },
];

const PERFORMANCE_CHART_CONFIG = {
  score: { label: "Avg Score", color: "hsl(262, 83%, 58%)" },
  completed: { label: "Courses Done", color: "hsl(142, 76%, 36%)" },
};

const DISTRIBUTION_CHART_CONFIG = {
  students: { label: "Students", color: "hsl(221, 83%, 53%)" },
};

const PerformanceDashboard = () => {
  const [students] = useState(MOCK_STUDENTS);
  const [progressData] = useState(MOCK_PROGRESS_DATA);
  const [distributionData] = useState(MOCK_SCORE_DISTRIBUTION);

  const totalStudents = students.length;
  const avgScore = Math.round(students.reduce((s, x) => s + x.score, 0) / totalStudents);
  const avgProgress = Math.round(students.reduce((s, x) => s + x.progress, 0) / totalStudents);
  const topPerformer = students[0];
  const completionRate = Math.round((students.filter((s) => s.coursesCompleted >= 5).length / totalStudents) * 100);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20 pt-16 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-pink-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.12),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.12),transparent_50%)]" />
      </div>

      <Navbar />

      <section className="relative py-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="mb-10">
            <Badge className="mb-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-0">
              <BarChart3 className="h-3.5 w-3.5 mr-2" />
              Analytics
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black leading-tight bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent">
              Performance Dashboard
            </h1>
            <p className="text-lg text-slate-600 mt-2 max-w-2xl">
              Student rankings, progress over time, and class statistics at a glance.
            </p>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="border-2 border-indigo-200/50 bg-white/90 backdrop-blur rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Total Students</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{totalStudents}</p>
                  </div>
                  <div className="h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <Users className="h-6 w-6 text-indigo-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 border-purple-200/50 bg-white/90 backdrop-blur rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Average Score</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{avgScore}%</p>
                  </div>
                  <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
                    <Award className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 border-emerald-200/50 bg-white/90 backdrop-blur rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Avg Progress</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{avgProgress}%</p>
                  </div>
                  <div className="h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-emerald-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 border-amber-200/50 bg-white/90 backdrop-blur rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Completion Rate</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{completionRate}%</p>
                  </div>
                  <div className="h-12 w-12 rounded-xl bg-amber-100 flex items-center justify-center">
                    <Target className="h-6 w-6 text-amber-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Student rank leaderboard */}
            <Card className="lg:col-span-1 border-2 border-slate-200/50 bg-white/90 backdrop-blur rounded-2xl shadow-lg overflow-hidden">
              <CardHeader className="pb-3">
                <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  Student Rank
                </CardTitle>
                <CardDescription>Leaderboard by overall score</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="divide-y divide-slate-100">
                  {students.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center gap-4 px-6 py-3 hover:bg-slate-50/80 transition-colors"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          s.rank === 1
                            ? "bg-amber-100 text-amber-700"
                            : s.rank === 2
                            ? "bg-slate-200 text-slate-700"
                            : s.rank === 3
                            ? "bg-amber-50 text-amber-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {s.rank === 1 ? <Medal className="h-4 w-4" /> : s.rank}
                      </span>
                      <Avatar className="h-9 w-9 border-2 border-white shadow">
                        <AvatarFallback className="bg-indigo-100 text-indigo-700 text-sm">
                          {s.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-900 truncate">{s.name}</p>
                        <p className="text-xs text-slate-500">Score: {s.score}% · {s.coursesCompleted} courses</p>
                      </div>
                      <Badge variant="secondary" className="shrink-0 bg-indigo-100 text-indigo-700">
                        #{s.rank}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Progress over time - Line chart */}
            <Card className="lg:col-span-2 border-2 border-slate-200/50 bg-white/90 backdrop-blur rounded-2xl shadow-lg overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-indigo-500" />
                  Progress Over Time
                </CardTitle>
                <CardDescription>Average score and courses completed by week</CardDescription>
              </CardHeader>
              <CardContent className="pb-6">
                <ChartContainer config={PERFORMANCE_CHART_CONFIG} className="h-[280px] w-full">
                  <LineChart data={progressData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
                    <XAxis dataKey="week" tick={{ fill: "hsl(215,16%,47%)" }} />
                    <YAxis yAxisId="left" tick={{ fill: "hsl(215,16%,47%)" }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: "hsl(215,16%,47%)" }} />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="score"
                      name="Avg Score %"
                      stroke="hsl(262, 83%, 58%)"
                      strokeWidth={2}
                      dot={{ fill: "hsl(262, 83%, 58%)" }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="completed"
                      name="Courses completed"
                      stroke="hsl(142, 76%, 36%)"
                      strokeWidth={2}
                      dot={{ fill: "hsl(142, 76%, 36%)" }}
                    />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Score distribution - Bar chart */}
          <Card className="border-2 border-slate-200/50 bg-white/90 backdrop-blur rounded-2xl shadow-lg overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-indigo-500" />
                Student Statistics – Score Distribution
              </CardTitle>
              <CardDescription>Number of students in each score range</CardDescription>
            </CardHeader>
            <CardContent className="pb-6">
              <ChartContainer config={DISTRIBUTION_CHART_CONFIG} className="h-[260px] w-full">
                <BarChart data={distributionData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
                  <XAxis type="number" tick={{ fill: "hsl(215,16%,47%)" }} />
                  <YAxis type="category" dataKey="range" width={60} tick={{ fill: "hsl(215,16%,47%)" }} />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="students" name="Students" fill="hsl(221, 83%, 53%)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Top performer highlight */}
          {topPerformer && (
            <Card className="mt-8 border-2 border-amber-200/60 bg-gradient-to-r from-amber-50/80 to-orange-50/80 backdrop-blur rounded-2xl overflow-hidden">
              <CardContent className="p-6 flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-amber-100 flex items-center justify-center">
                    <Trophy className="h-8 w-8 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-amber-800">Top performer this period</p>
                    <p className="text-2xl font-bold text-slate-900">{topPerformer.name}</p>
                    <p className="text-slate-600">
                      Score: {topPerformer.score}% · Progress: {topPerformer.progress}% · {topPerformer.coursesCompleted} courses
                    </p>
                  </div>
                </div>
                <Badge className="ml-auto bg-amber-500 text-white border-0 text-base px-4 py-2">
                  <Sparkles className="h-4 w-4 mr-1" />
                  Rank #1
                </Badge>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </main>
  );
};

export default PerformanceDashboard;
