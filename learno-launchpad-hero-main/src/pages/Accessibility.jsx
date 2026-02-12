import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Eye,
  Volume2,
  Captions,
  Contrast,
  Type,
  MousePointerClick,
  Keyboard,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const Accessibility = () => {
  const features = [
    {
      icon: Eye,
      title: "Screen Reader Support",
      description: "Full compatibility with NVDA, JAWS, VoiceOver, and TalkBack. Semantic HTML and ARIA labels throughout.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Captions,
      title: "Closed Captions",
      description: "All video content includes accurate, synchronized captions. Customizable font size and positioning.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Contrast,
      title: "High Contrast Mode",
      description: "Enhanced visibility with WCAG AAA compliant color schemes. Toggle between light and dark high-contrast themes.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Type,
      title: "Text Scaling",
      description: "Adjustable font sizes from 100% to 300%. Supports browser zoom and custom text scaling preferences.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Keyboard,
      title: "Keyboard Navigation",
      description: "Complete keyboard accessibility. Tab order, skip links, and keyboard shortcuts for all interactive elements.",
      color: "from-indigo-500 to-violet-500",
    },
    {
      icon: MousePointerClick,
      title: "Focus Indicators",
      description: "Clear, visible focus states for all interactive elements. Customizable focus ring colors and sizes.",
      color: "from-rose-500 to-pink-500",
    },
  ];

  const tips = [
    "Use Tab to navigate between interactive elements",
    "Press Enter or Space to activate buttons and links",
    "Use arrow keys to navigate within menus and lists",
    "Press Escape to close modals and dialogs",
    "Screen reader users: Use heading navigation (H key) to jump between sections",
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
              Inclusive by Design
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black leading-tight bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Accessibility First
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Every feature is built with accessibility in mind. Use our tools to customize your experience and learn in the way that works best for you.
            </p>
          </div>
        </div>
      </section>

      {/* Accessibility Toggle Panel */}
      <section className="relative py-12">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <Card className="border-2 border-blue-200/50 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 shadow-2xl shadow-blue-500/10 rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
              <CardTitle className="text-3xl font-bold flex items-center gap-3">
                <Eye className="h-8 w-8" />
                Accessibility Preferences
              </CardTitle>
              <CardDescription className="text-blue-100 text-base mt-2">
                Customize your learning experience with these accessibility options
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/80 border border-slate-200 hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                    <Contrast className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <Label htmlFor="high-contrast" className="text-lg font-semibold text-slate-900 cursor-pointer">
                      High Contrast Mode
                    </Label>
                    <p className="text-sm text-slate-600">Enhanced visibility with WCAG AAA compliant colors</p>
                  </div>
                </div>
                <Switch id="high-contrast" className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-orange-500 data-[state=checked]:to-red-500" />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/80 border border-slate-200 hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                    <Captions className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <Label htmlFor="captions" className="text-lg font-semibold text-slate-900 cursor-pointer">
                      Always Show Captions
                    </Label>
                    <p className="text-sm text-slate-600">Display closed captions for all video content</p>
                  </div>
                </div>
                <Switch id="captions" className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-purple-500 data-[state=checked]:to-pink-500" />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/80 border border-slate-200 hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                    <Volume2 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <Label htmlFor="audio-descriptions" className="text-lg font-semibold text-slate-900 cursor-pointer">
                      Audio Descriptions
                    </Label>
                    <p className="text-sm text-slate-600">Narrated descriptions of visual content</p>
                  </div>
                </div>
                <Switch id="audio-descriptions" className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-500 data-[state=checked]:to-cyan-500" />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/80 border border-slate-200 hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                    <Type className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <Label htmlFor="large-text" className="text-lg font-semibold text-slate-900 cursor-pointer">
                      Large Text Mode
                    </Label>
                    <p className="text-sm text-slate-600">Increase font size for better readability</p>
                  </div>
                </div>
                <Switch id="large-text" className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-green-500 data-[state=checked]:to-emerald-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Accessibility Features</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive accessibility tools designed to make learning accessible for everyone
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="group border-2 border-slate-200/50 bg-white hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 rounded-2xl overflow-hidden"
              >
                <CardHeader className="p-6">
                  <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Keyboard Navigation Tips */}
      <section className="relative py-16 bg-gradient-to-br from-slate-100 to-blue-100/50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <Card className="border-2 border-blue-200 bg-white/90 shadow-xl rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8">
              <CardTitle className="text-3xl font-bold flex items-center gap-3">
                <Keyboard className="h-8 w-8" />
                Keyboard Navigation Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-4">
                {tips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 hover:shadow-md transition-all">
                    <CheckCircle2 className="h-6 w-6 text-blue-600 mt-0.5 flex-shrink-0" />
                    <p className="text-slate-700 font-medium">{tip}</p>
                  </div>
                ))}
              </div>
              <Button
                size="lg"
                className="mt-8 w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Learn More About Screen Readers
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <Card className="border-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-black mb-4">Need Help Getting Started?</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Our accessibility team is here to help you customize your experience and answer any questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl h-12 px-8 font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Contact Support
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 rounded-xl h-12 px-8 font-semibold"
                >
                  View Documentation
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default Accessibility;

