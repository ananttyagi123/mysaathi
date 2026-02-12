import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const CourseCard = ({ title, description, icon: Icon }) => {
  return (
    <Card className="group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 p-6 rounded-xl border border-white/40 hover:border-accent/40 relative overflow-hidden bg-white/80 backdrop-blur-md">
      {/* Animated gradient background on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/5 pointer-events-none" />
      
      <CardHeader className="flex items-start gap-4 relative">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-primary via-accent to-cyan-500 flex items-center justify-center mb-0 shadow-lg group-hover:shadow-accent/25 transition-all duration-300 relative transform group-hover:rotate-3">
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-xl bg-accent opacity-0 group-hover:opacity-30 blur-xl transition-all duration-300" />
          <Icon className="w-7 h-7 text-white relative z-10 transform group-hover:scale-110 transition-transform duration-300" />
        </div>
        <div>
          <CardTitle className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80">{title}</CardTitle>
          <CardDescription className="text-sm text-muted-foreground/90">{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="mt-4">
        <Button 
          variant="outline" 
          className="w-full mt-2 group-hover:border-primary/30 group-hover:bg-primary/5 transition-colors duration-300"
        >
          Learn More
        </Button>
      </CardContent>
    </Card>
  );
};

export default CourseCard;
