import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const Login = () => {
  return (
    <div className="relative min-h-screen bg-[#fef9f5] overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_720px_at_20%_-120px,rgba(253,186,116,0.25),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_780px_at_80%_-100px,rgba(165,180,252,0.18),transparent)]" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center px-6 py-10">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6 text-[#0f172a]">
            <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[#0f172a] shadow-sm ring-1 ring-slate-200 hover:bg-white">
              <GraduationCap className="h-4 w-4 text-[#f97316]" />
              Back to home
            </Link>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-[3rem] font-black leading-tight">
                We kept the login simple, so you can jump back into learning faster.
              </h1>
              <p className="text-lg text-slate-600">
                Pick up where you left off—whether that’s revisiting a sign language module, checking community
                challenges, or joining a live mentor call.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#fecdd3]/60 bg-white/70 backdrop-blur px-4 py-3 shadow-[0_20px_45px_-40px_rgba(15,23,42,0.8)]">
                <p className="text-sm font-semibold text-[#f97316]">Session sync</p>
                <p className="text-xs text-slate-600 mt-1">
                  Your progress, notes, and reminders follow you across devices.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e0e7ff]/70 bg-white/70 backdrop-blur px-4 py-3 shadow-[0_20px_45px_-40px_rgba(79,70,229,0.9)]">
                <p className="text-sm font-semibold text-[#6366f1]">Trusted access</p>
                <p className="text-xs text-slate-600 mt-1">
                  Protected with encrypted logins and optional family accounts.
                </p>
              </div>
            </div>
          </div>

          <Card className="w-full border-[#fbbf24]/50 bg-white/85 backdrop-blur rounded-3xl shadow-[0_30px_90px_-60px_rgba(245,158,11,0.75)]">
            <CardHeader className="space-y-6">
              <div className="flex items-center justify-center gap-2 text-2xl font-bold text-[#0f172a]">
                <GraduationCap className="w-8 h-8 text-[#f97316]" />
                <span>My Saathi</span>
              </div>
              <div className="space-y-2 text-center">
                <CardTitle className="text-2xl text-[#0f172a]">Welcome back</CardTitle>
                <CardDescription className="text-slate-600">
                  Enter your details to return to your learning space.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-[#475569]">
                  Email address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-11 rounded-xl border-[#e2e8f0]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-[#475569]">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-11 rounded-xl border-[#e2e8f0]"
                />
              </div>
              <Button className="w-full h-12 rounded-xl bg-[#0f172a] text-white hover:bg-[#0f172a]/90" size="lg">
                Sign in
              </Button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-slate-500">Or continue with</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full h-12 rounded-xl border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                size="lg"
              >
                <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Sign in with Google
              </Button>
            </CardContent>
            <CardFooter className="flex flex-col space-y-3">
              <div className="text-sm text-center text-slate-600">
                New to My Saathi?{" "}
                <Link to="/register" className="text-[#f97316] hover:underline font-medium">
                  Create an account
                </Link>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;
