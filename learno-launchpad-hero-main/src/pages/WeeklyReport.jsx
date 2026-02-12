import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { BarChart3, Calendar, Target, CheckSquare, FileText, Sparkles, Pencil, Trash2, Paperclip, X } from "lucide-react";

const MAX_FILE_SIZE = 1.5 * 1024 * 1024; // 1.5MB per file (localStorage-friendly)
const MAX_ATTACHMENTS = 3;

const STORAGE_KEY = "mysaathi_weekly_reports";

const getStoredReports = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveReports = (reports) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
};

const emptyForm = () => ({
  weekLabel: "",
  weekStart: "",
  performanceScore: "",
  goalsAchieved: "",
  tasksCompleted: "",
  notes: "",
  attachments: [],
});

const WeeklyReport = () => {
  const { toast } = useToast();
  const fileInputRef = useRef(null);
  const [reports, setReports] = useState(getStoredReports);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm());

  useEffect(() => {
    saveReports(reports);
  }, [reports]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const { weekLabel, weekStart, performanceScore, goalsAchieved, tasksCompleted, notes } = form;
    if (!weekLabel?.trim()) {
      toast({ title: "Week required", description: "Please enter a week label (e.g. Week of Jan 1–7)." });
      return;
    }
    if (editingId) {
      setReports((prev) =>
        prev.map((r) =>
          r.id === editingId
            ? {
                ...r,
                weekLabel: weekLabel.trim(),
                weekStart: weekStart || r.weekStart,
                performanceScore: performanceScore ? Number(performanceScore) : r.performanceScore,
                goalsAchieved: goalsAchieved?.trim() ?? "",
                tasksCompleted: tasksCompleted?.trim() ?? "",
                notes: notes?.trim() ?? "",
                attachments: form.attachments ?? [],
                updatedAt: new Date().toISOString(),
              }
            : r
        )
      );
      toast({ title: "Report updated", description: "Your weekly performance record has been updated." });
      setEditingId(null);
    } else {
      const newReport = {
        id: Date.now().toString(),
        weekLabel: weekLabel.trim(),
        weekStart: weekStart || null,
        performanceScore: performanceScore ? Number(performanceScore) : null,
        goalsAchieved: goalsAchieved?.trim() ?? "",
        tasksCompleted: tasksCompleted?.trim() ?? "",
        notes: notes?.trim() ?? "",
        attachments: form.attachments ?? [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setReports((prev) => [newReport, ...prev]);
      toast({ title: "Report saved", description: "Your weekly performance record has been saved." });
    }
    setForm(emptyForm());
  };

  const loadReport = (id) => {
    const report = reports.find((r) => r.id === id);
    if (!report) return;
    setEditingId(id);
    setForm({
      weekLabel: report.weekLabel ?? "",
      weekStart: report.weekStart ?? "",
      performanceScore: report.performanceScore != null ? String(report.performanceScore) : "",
      goalsAchieved: report.goalsAchieved ?? "",
      tasksCompleted: report.tasksCompleted ?? "",
      notes: report.notes ?? "",
      attachments: report.attachments ?? [],
    });
    toast({ title: "Report loaded", description: "Edit and click Update to save changes." });
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    const file = files[0];
    if (form.attachments.length >= MAX_ATTACHMENTS) {
      toast({
        title: "Limit reached",
        description: `You can attach up to ${MAX_ATTACHMENTS} documents per report.`,
      });
      e.target.value = "";
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast({
        title: "File too large",
        description: "Please choose a file smaller than 1.5 MB (for storage).",
      });
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        attachments: [
          ...prev.attachments,
          { id: Date.now().toString(), name: file.name, size: file.size, data: reader.result },
        ],
      }));
      toast({ title: "Document attached", description: `${file.name} added.` });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const removeAttachment = (id) => {
    setForm((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((a) => a.id !== id),
    }));
  };

  const handleDelete = (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm());
    }
    toast({ title: "Report removed", description: "The weekly report has been deleted." });
  };

  const clearForm = () => {
    setEditingId(null);
    setForm(emptyForm());
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/30 to-orange-50/20 pt-16 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 via-orange-600/10 to-rose-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.12),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(249,115,22,0.12),transparent_50%)]" />
      </div>

      <Navbar />

      <section className="relative py-12">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="mx-auto max-w-3xl text-center mb-10 space-y-4">
            <Badge className="w-fit mx-auto px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
              <BarChart3 className="h-3.5 w-3.5 mr-2" />
              Performance tracking
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black leading-tight bg-gradient-to-r from-slate-900 via-amber-900 to-orange-900 bg-clip-text text-transparent">
              Weekly Report
            </h1>
            <p className="text-lg text-slate-600">
              Save or update your overall performance record. Track goals, tasks, and notes week by week.
            </p>
          </div>

          <Card className="border-2 border-amber-200/50 bg-white/90 backdrop-blur rounded-3xl shadow-xl overflow-hidden mb-8">
            <div className="h-2 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />
            <CardHeader className="p-8">
              <CardTitle className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-amber-600" />
                {editingId ? "Update performance record" : "Add new weekly record"}
              </CardTitle>
              <CardDescription className="text-slate-600 mt-1">
                Fill in the details below and save or update your record.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <form onSubmit={handleSave} className="space-y-6">
                {reports.length > 0 && (
                  <div className="space-y-2">
                    <Label>Load a report to update</Label>
                    <Select
                      value={editingId ?? "_new"}
                      onValueChange={(id) => (id === "_new" ? clearForm() : loadReport(id))}
                    >
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Select week to edit (or choose New report)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="_new">— New report —</SelectItem>
                        {reports.map((r) => (
                          <SelectItem key={r.id} value={r.id}>
                            {r.weekLabel} {r.performanceScore != null ? `(Score: ${r.performanceScore})` : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weekLabel" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-amber-600" />
                      Week label
                    </Label>
                    <Input
                      id="weekLabel"
                      placeholder="e.g. Week of Jan 1–7"
                      value={form.weekLabel}
                      onChange={(e) => handleChange("weekLabel", e.target.value)}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weekStart">Week start date</Label>
                    <Input
                      id="weekStart"
                      type="date"
                      value={form.weekStart}
                      onChange={(e) => handleChange("weekStart", e.target.value)}
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="performanceScore">Overall performance score (1–10)</Label>
                  <Input
                    id="performanceScore"
                    type="number"
                    min={1}
                    max={10}
                    placeholder="1–10"
                    value={form.performanceScore}
                    onChange={(e) => handleChange("performanceScore", e.target.value)}
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="goalsAchieved" className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-amber-600" />
                    Goals achieved
                  </Label>
                  <Textarea
                    id="goalsAchieved"
                    placeholder="What goals did you achieve this week?"
                    value={form.goalsAchieved}
                    onChange={(e) => handleChange("goalsAchieved", e.target.value)}
                    rows={3}
                    className="rounded-xl resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tasksCompleted" className="flex items-center gap-2">
                    <CheckSquare className="h-4 w-4 text-amber-600" />
                    Tasks completed
                  </Label>
                  <Textarea
                    id="tasksCompleted"
                    placeholder="List tasks or activities you completed"
                    value={form.tasksCompleted}
                    onChange={(e) => handleChange("tasksCompleted", e.target.value)}
                    rows={3}
                    className="rounded-xl resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes" className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-amber-600" />
                    Notes / reflection
                  </Label>
                  <Textarea
                    id="notes"
                    placeholder="Any notes or reflections on the week"
                    value={form.notes}
                    onChange={(e) => handleChange("notes", e.target.value)}
                    rows={3}
                    className="rounded-xl resize-none"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    <Paperclip className="h-4 w-4 text-amber-600" />
                    Additional document(s)
                  </Label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {form.attachments.length > 0 && (
                    <ul className="space-y-2">
                      {form.attachments.map((att) => (
                        <li
                          key={att.id}
                          className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                        >
                          <span className="truncate font-medium text-slate-700" title={att.name}>
                            {att.name}
                          </span>
                          <span className="text-slate-500 flex-shrink-0">
                            {(att.size / 1024).toFixed(1)} KB
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-slate-500 hover:text-red-600 flex-shrink-0"
                            onClick={() => removeAttachment(att.id)}
                            aria-label={`Remove ${att.name}`}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-xl border-dashed border-amber-300 hover:border-amber-400 hover:bg-amber-50/50"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={form.attachments.length >= MAX_ATTACHMENTS}
                  >
                    <Paperclip className="h-4 w-4 mr-2" />
                    {form.attachments.length >= MAX_ATTACHMENTS
                      ? "Maximum attachments reached"
                      : "Attach document"}
                  </Button>
                  <p className="text-xs text-slate-500">
                    PDF, Word, text or images. Max 1.5 MB per file, up to {MAX_ATTACHMENTS} files. Stored with your report.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    type="submit"
                    className="rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white"
                  >
                    {editingId ? "Update record" : "Save record"}
                  </Button>
                  {editingId && (
                    <Button type="button" variant="outline" className="rounded-xl" onClick={clearForm}>
                      Cancel edit
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          {reports.length > 0 && (
            <Card className="border-2 border-slate-200/50 bg-white/90 backdrop-blur rounded-2xl shadow-lg overflow-hidden">
              <CardHeader className="p-6">
                <CardTitle className="text-xl font-bold text-slate-900">Saved reports</CardTitle>
                <CardDescription>Your weekly performance records. Load one to update or delete.</CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <ul className="space-y-3">
                  {reports.map((r) => (
                    <li
                      key={r.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-amber-200 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900">{r.weekLabel}</p>
                        <p className="text-sm text-slate-600 mt-0.5">
                          {r.weekStart && <span>{r.weekStart}</span>}
                          {r.performanceScore != null && (
                            <span className={r.weekStart ? " ml-2" : ""}>
                              Score: {r.performanceScore}/10
                            </span>
                          )}
                          {r.attachments?.length > 0 && (
                            <span className="ml-2 inline-flex items-center gap-1">
                              <Paperclip className="h-3.5 w-3.5" />
                              {r.attachments.length} doc{r.attachments.length !== 1 ? "s" : ""}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="rounded-lg"
                          onClick={() => loadReport(r.id)}
                        >
                          <Pencil className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="rounded-lg text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleDelete(r.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </main>
  );
};

export default WeeklyReport;
