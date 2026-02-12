import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 sm:px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <GraduationCap className="w-8 h-8" />
            <span>My Saathi</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link
              to="/blog"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Blog
            </Link>
            <Link
              to="/accessibility"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Accessibility
            </Link>
            <Link
              to="/contact"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Contact
            </Link>
            <Link
              to="/careers"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Careers
            </Link>
            <Link
              to="/feedback"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Feedback
            </Link>
            <Link
              to="/weekly-report"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Weekly Report
            </Link>
            <Link
              to="/performance-dashboard"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Performance
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/register">
              <Button variant="outline">Sign Up</Button>
            </Link>
            <Link to="/login">
              <Button>Login</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
