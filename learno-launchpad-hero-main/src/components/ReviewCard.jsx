import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const ReviewCard = ({ name, role, review, rating }) => {
  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1 group backdrop-blur-md bg-white/80 rounded-xl border-white/40 hover:border-accent/40">
      {/* Decorative gradient background */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/5 pointer-events-none" />

      <CardContent className="p-6 relative">
        {/* Avatar and rating */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 ring-2 ring-accent/20 ring-offset-2 ring-offset-background transition-all duration-300 group-hover:ring-accent/40 group-hover:ring-offset-4">
              <AvatarImage src={`/reviews/${name.toLowerCase().replace(' ', '-')}.jpg`} alt={name} />
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground font-medium">
                {name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-semibold text-foreground">{name}</h4>
              <p className="text-sm text-muted-foreground">{role}</p>
            </div>
          </div>
          <div className="flex items-center gap-0.5">
            {Array(5)
              .fill(null)
              .map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={`${
                    i < rating ? "fill-primary text-primary" : "fill-muted/20 text-muted/20"
                  }`}
                />
              ))}
          </div>
        </div>

        {/* Review text with quotation marks */}
        <div className="relative">
          <span className="absolute -top-2 -left-1 text-4xl text-primary/20 font-serif">
            &ldquo;
          </span>
          <p className="text-foreground/90 pt-2 pl-4 italic">
            {review}
            <span className="text-4xl text-primary/20 font-serif leading-none ml-1">
              &rdquo;
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReviewCard;