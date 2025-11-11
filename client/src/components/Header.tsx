import { BookOpen } from "lucide-react";
import { ThemeSwitcher } from "./ui/theme-switcher";
import { Link } from "wouter";

export function Header() {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate rounded-md px-3 py-2 -ml-3 cursor-pointer">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="font-serif text-xl font-bold">StudyGen</span>
            </div>
          </Link>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
