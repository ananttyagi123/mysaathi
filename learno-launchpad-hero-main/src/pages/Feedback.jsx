import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Star, Sparkles, Heart, MessageCircle, CheckCircle2 } from "lucide-react";

const Feedback = () => {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message || rating === 0) {
      toast({
        title: "Missing details",
        description: "Please fill all fields and add a rating.",
      });
      return;
    }
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 700));
      toast({
        title: "Thank you!",
        description: "Your feedback helps us improve My Saathi.",
      });
      setName("");
      setEmail("");
      setMessage("");
      setRating(0);
    } finally {
      setSubmitting(false);
    }
  };

  const reasons = [
    "It helps us balance animation with calm moments for learners who need more processing time.",
    "It ensures captions, gestures, and language choices are friendly and easy to follow.",
    "It highlights the small wins worth celebrating with the community.",
  ];

  const testimonials = [
    { text: "My son now signs along with the videos—it's become our bedtime ritual.", author: "Priya" },
    { text: "The pacing lets me learn with my daughter after work without feeling rushed.", author: "Miguel" },
    { text: "Community challenges helped our volunteering group stay coordinated.", author: "Aisha" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 pt-16 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12 space-y-6">
            <Badge className="w-fit mx-auto px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white border-0">
              <Sparkles className="h-3.5 w-3.5 mr-2" />
              We're listening
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black leading-tight bg-gradient-to-r from-slate-900 via-pink-900 to-rose-900 bg-clip-text text-transparent">
              Tell us what made you smile—or pause.
            </h1>
            <p className="text-lg text-slate-600">
              We read every note and voice memo shared with us. Feedback shapes what we build next, from the pacing of
              lessons to the color of the subtitles.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {/* Feedback Form */}
            <Card className="md:col-span-3 border-2 border-pink-200/50 bg-white/90 backdrop-blur rounded-3xl shadow-2xl overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-pink-600 via-rose-600 to-orange-600" />
              <CardHeader className="p-8">
                <CardTitle className="text-2xl font-black text-slate-900 flex items-center gap-3">
                  <MessageCircle className="h-6 w-6 text-pink-600" />
                  Feedback form
                </CardTitle>
                <CardDescription className="text-base text-slate-600 mt-2">
                  Share your thoughts in your own words—short notes or long reflections welcome.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-900">Name</label>
                      <Input
                        placeholder="Jane Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-12 rounded-xl border-slate-300 focus:border-pink-500 focus:ring-pink-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-900">Email</label>
                      <Input
                        type="email"
                        placeholder="jane@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 rounded-xl border-slate-300 focus:border-pink-500 focus:ring-pink-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-900">How did it feel?</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setRating(i)}
                          className={`h-12 w-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                            rating >= i
                              ? "bg-gradient-to-br from-pink-500 to-rose-500 text-white border-pink-600 shadow-lg scale-110"
                              : "hover:bg-pink-50 border-slate-300 hover:border-pink-300"
                          }`}
                          aria-label={`Rate ${i} star${i > 1 ? "s" : ""}`}
                        >
                          <Star className={`h-6 w-6 ${rating >= i ? "fill-current" : ""}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-900">Message</label>
                    <Textarea
                      placeholder="Tell us about a moment, a feature, or a feeling..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={6}
                      className="rounded-xl border-slate-300 focus:border-pink-500 focus:ring-pink-500"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
                    disabled={submitting}
                  >
                    {submitting ? "Sending..." : "Share feedback"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Sidebar */}
            <div className="md:col-span-2 space-y-6">
              <Card className="border-2 border-blue-200/50 bg-white/90 backdrop-blur rounded-3xl shadow-xl overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-blue-600 to-cyan-600" />
                <CardHeader className="p-6">
                  <CardTitle className="text-xl font-black text-slate-900 flex items-center gap-3">
                    <Heart className="h-5 w-5 text-blue-600" />
                    Why your feedback matters
                  </CardTitle>
                  <CardDescription className="text-slate-600 mt-2">
                    Every voice shapes what we build next.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-4">
                  {reasons.map((reason, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-slate-600">{reason}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-200/50 bg-gradient-to-br from-yellow-50/80 to-orange-50/80 backdrop-blur rounded-3xl shadow-xl overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-yellow-500 to-orange-500" />
                <CardHeader className="p-6">
                  <CardTitle className="text-xl font-black text-slate-900 flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-orange-600" />
                    Notes from the community
                  </CardTitle>
                  <CardDescription className="text-slate-600 mt-2">
                    Shared with permission from our learners.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-4">
                  {testimonials.map((testimonial, index) => (
                    <div
                      key={index}
                      className="rounded-xl border-2 border-yellow-200/50 bg-white/80 p-4 shadow-sm hover:shadow-md transition-all"
                    >
                      <p className="text-sm text-slate-700 mb-2 italic">"{testimonial.text}"</p>
                      <p className="text-xs font-semibold text-slate-600">— {testimonial.author}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Feedback;
