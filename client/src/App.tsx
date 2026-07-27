import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Schools from "./pages/Schools";
import WhySport from "./pages/WhySport";
import Benefits from "./pages/Benefits";
import Process from "./pages/Process";
import CaseStudies from "./pages/CaseStudies";
import Leadership from "./pages/Leadership";
import Partners from "./pages/Partners";
import AnnualReports from "./pages/AnnualReports";
import Downloads from "./pages/Downloads";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/schools" component={Schools} />
          <Route path="/why-sport" component={WhySport} />
          <Route path="/benefits" component={Benefits} />
          <Route path="/process" component={Process} />
          <Route path="/case-studies" component={CaseStudies} />
          <Route path="/leadership" component={Leadership} />
          <Route path="/partners" component={Partners} />
          <Route path="/annual-reports" component={AnnualReports} />
          <Route path="/downloads" component={Downloads} />
          <Route path="/contact" component={Contact} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/terms" component={TermsConditions} />
          <Route path="/404" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
