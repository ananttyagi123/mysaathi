import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { GraduationCap, ArrowLeft, Users, Handshake, Sparkles } from "lucide-react";

const Register = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center px-6 py-12">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8 text-slate-900">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur px-4 py-2 text-sm font-medium text-slate-700 shadow-lg hover:bg-white hover:shadow-xl transition-all border border-slate-200"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                  Join our community
                </div>
                <h1 className="text-4xl md:text-5xl font-black leading-tight bg-gradient-to-r from-slate-900 via-purple-900 to-pink-900 bg-clip-text text-transparent">
                  Let's co-create a learning journey that fits your family's rhythm.
                </h1>
                <p className="mt-4 text-lg text-slate-600">
                  Tell us who's learning and what support looks like at home. We'll help you build a path that celebrates
                  small wins every day.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="border-2 border-pink-200/50 bg-white/90 backdrop-blur shadow-lg hover:shadow-xl transition-all rounded-2xl">
                  <CardContent className="p-5">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center mb-3 shadow-lg">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1">Guided onboarding</h3>
                    <p className="text-sm text-slate-600">
                      We schedule a welcome call to understand needs, preferences, and accessibility must-haves.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-2 border-purple-200/50 bg-white/90 backdrop-blur shadow-lg hover:shadow-xl transition-all rounded-2xl">
                  <CardContent className="p-5">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center mb-3 shadow-lg">
                      <Handshake className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1">Community buddy</h3>
                    <p className="text-sm text-slate-600">
                      You'll be paired with a mentor or parent moderator for weekly check-ins.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <Card className="w-full border-2 border-purple-200/50 bg-white/90 backdrop-blur rounded-3xl shadow-2xl overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600" />
            <CardHeader className="space-y-6 p-8">
              <div className="flex items-center justify-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  My Saathi
                </span>
              </div>
              <div className="space-y-2 text-center">
                <CardTitle className="text-3xl font-black text-slate-900">Create an account</CardTitle>
                <CardDescription className="text-base text-slate-600">
                  A few details help us tailor learning paths and community access.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 p-8 pt-0">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-semibold text-slate-900">
                  Full name
                </Label>
                <Input
                  id="name"
                  placeholder="Jane Doe"
                  className="h-12 rounded-xl border-slate-300 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-slate-900">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-12 rounded-xl border-slate-300 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-semibold text-slate-900">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="h-12 rounded-xl border-slate-300 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password" className="text-sm font-semibold text-slate-900">
                    Confirm password
                  </Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="••••••••"
                    className="h-12 rounded-xl border-slate-300 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>
              </div>

              <Button
                className="w-full h-12 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
                size="lg"
              >
                Create account
              </Button>
            </CardContent>
            <CardFooter className="flex flex-col space-y-3 p-8 pt-0">
              <div className="text-sm text-center text-slate-600">
                Already part of My Saathi?{" "}
                <Link to="/login" className="font-semibold text-purple-600 hover:text-purple-700 hover:underline">
                  Sign in
                </Link>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Register;
