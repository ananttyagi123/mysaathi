import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  BookOpen,
  Calendar,
  User,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  Award,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

const Blog = () => {
  const featuredArticle = {
    title: "Breaking Barriers: How Inclusive Education Transforms Communities",
    excerpt: "Discover how My Saathi's community-driven approach is creating lasting change in classrooms and homes across the country. Real stories from students, parents, and educators.",
    author: "Aarya Gupta",
    date: "March 15, 2024",
    category: "Community Impact",
    image: "gradient-to-br from-blue-500 to-purple-600",
    readTime: "8 min read",
  };

  const articles = [
    {
      title: "New Course Launch: Advanced Sign Language for Educators",
      excerpt: "We're excited to announce our latest course designed specifically for teachers and educators working with deaf and hard-of-hearing students.",
      author: "Sara Ali",
      date: "March 10, 2024",
      category: "Course Updates",
      readTime: "5 min read",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Celebrating 5,000 Learning Milestones: Student Success Stories",
      excerpt: "Join us in celebrating the incredible achievements of our learners. From first words to advanced concepts, every milestone matters.",
      author: "Rohan Mehta",
      date: "March 5, 2024",
      category: "Success Stories",
      readTime: "6 min read",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Upcoming Webinar: Accessibility in Digital Learning",
      excerpt: "Register for our free webinar on April 1st where we'll discuss best practices for creating accessible educational content.",
      author: "Daniel Lee",
      date: "March 1, 2024",
      category: "Events",
      readTime: "3 min read",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Volunteer Spotlight: Meet Our Community Champions",
      excerpt: "Learn about the amazing volunteers who make My Saathi possible. From interpreters to mentors, these heroes are changing lives.",
      author: "Aarya Gupta",
      date: "February 25, 2024",
      category: "Community",
      readTime: "7 min read",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Technology Update: Enhanced 3D Learning Experiences",
      excerpt: "We've rolled out major improvements to our 3D visualization tools, making complex concepts easier to understand for all learners.",
      author: "Rohan Mehta",
      date: "February 20, 2024",
      category: "Product Updates",
      readTime: "4 min read",
      color: "from-indigo-500 to-violet-500",
    },
    {
      title: "Research: The Impact of Visual Learning on Retention",
      excerpt: "New research findings show how 3D visualizations and interactive content significantly improve learning outcomes and information retention.",
      author: "Sara Ali",
      date: "February 15, 2024",
      category: "Research",
      readTime: "9 min read",
      color: "from-rose-500 to-pink-500",
    },
  ];

  const categories = [
    { name: "All Posts", count: 24, active: true },
    { name: "Course Updates", count: 8 },
    { name: "Community Impact", count: 6 },
    { name: "Success Stories", count: 5 },
    { name: "Events", count: 3 },
    { name: "Product Updates", count: 2 },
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
              News & Updates
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black leading-tight bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Blog & News
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Stay updated with the latest in inclusive education, course launches, community stories, and learning insights.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="relative py-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category.name}
                variant={category.active ? "default" : "outline"}
                className={`rounded-full px-6 h-10 font-medium transition-all ${
                  category.active
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl"
                    : "border-slate-300 text-slate-700 hover:border-blue-400 hover:text-blue-600"
                }`}
              >
                {category.name}
                <Badge variant="secondary" className="ml-2 bg-slate-200 text-slate-700">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="relative py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <Card className="border-2 border-blue-200/50 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 shadow-2xl shadow-blue-500/10 rounded-3xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className={`bg-gradient-to-br ${featuredArticle.image} p-12 flex items-center justify-center`}>
                <BookOpen className="h-32 w-32 text-white/80" />
              </div>
              <CardHeader className="p-12">
                <Badge className="mb-4 w-fit bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">
                  {featuredArticle.category}
                </Badge>
                <CardTitle className="text-4xl font-black text-slate-900 mb-4 leading-tight">
                  {featuredArticle.title}
                </CardTitle>
                <CardDescription className="text-lg text-slate-600 mb-6">
                  {featuredArticle.excerpt}
                </CardDescription>
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-12 w-12 border-2 border-blue-200">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white font-semibold">
                      {featuredArticle.author.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-slate-900">{featuredArticle.author}</p>
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <Calendar className="h-4 w-4" />
                      {featuredArticle.date}
                      <Clock className="h-4 w-4 ml-2" />
                      {featuredArticle.readTime}
                    </div>
                  </div>
                </div>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl h-12 px-8 font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Read Full Article
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardHeader>
            </div>
          </Card>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <Card
                key={index}
                className="group border-2 border-slate-200/50 bg-white hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className={`h-48 bg-gradient-to-br ${article.color} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                  <BookOpen className="h-16 w-16 text-white/60" />
                </div>
                <CardHeader className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-slate-100 text-slate-700 border-0">
                      {article.category}
                    </Badge>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {article.title}
                  </CardTitle>
                  <CardDescription className="text-slate-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </CardDescription>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-400 text-white text-xs">
                        {article.author.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900">{article.author}</p>
                      <p className="text-xs text-slate-500">{article.date}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative py-20">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <Card className="border-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-12 text-center">
              <TrendingUp className="h-16 w-16 mx-auto mb-6 text-white/90" />
              <h2 className="text-4xl font-black mb-4">Stay Updated</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Subscribe to our newsletter and never miss an update about new courses, events, and community stories.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 h-12 px-4 rounded-xl border-0 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-white/50"
                />
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl h-12 px-8 font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default Blog;

