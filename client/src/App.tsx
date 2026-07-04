// Reference: Replit Auth integration blueprint
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProfileCompletionHandler } from "@/components/ProfileCompletionHandler";
import { AuthSessionSync } from "@/components/AuthSessionSync";
import { UrlCleanup } from "@/components/UrlCleanup";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import Results from "@/pages/Results";
import Contact from "@/pages/Contact";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import Disclaimer from "@/pages/Disclaimer";
import About from "@/pages/About";
import NotFound from "@/pages/not-found";
import Auth from "@/pages/Auth";

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();

  // Avoid blanking the UI during auth loading; prefer rendering with current state

  // Block authenticated routes if profile is not completed
  // During development, if backend user is unavailable, allow routes (avoid NotFound flicker)
  const profileComplete = !isAuthenticated || !user || (user && user.profileCompleted);

  return (
    <>
      <AuthSessionSync />
      <Switch>
        <Route path="/">{isAuthenticated ? (profileComplete ? <Home /> : null) : <Landing />}</Route>
        <Route path="/auth" component={Auth} />
        <Route path="/results/:id">{isAuthenticated && profileComplete ? <Results /> : <NotFound />}</Route>
        <Route path="/contact" component={Contact} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/disclaimer" component={Disclaimer} />
        <Route path="/about" component={About} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <TooltipProvider>
          <div className="min-h-screen flex flex-col">
            <UrlCleanup />
            <Header />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </div>
          <ProfileCompletionHandler />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
