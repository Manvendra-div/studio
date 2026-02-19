import { ArrowRight, BarChart2, Camera, ChevronRight, Clock, ClipboardList, Users, Settings, AlertTriangle, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { Badge } from "@/components/ui/badge";

const features = [
  { title: "No Proxy Attendance", description: "A student's face cannot be lent or shared like an ID card, ensuring authentic presence." },
  { title: "Real-Time Processing", description: "Attendance is marked in under one second, saving valuable class time." },
  { title: "Zero Hardware Cost", description: "Runs on any existing laptop or tablet with a webcam. No special equipment needed." },
  { title: "Parallel Detection", description: "Recognizes and marks multiple students in a single camera frame." },
  { title: "Secure Digital Records", description: "All attendance data is encrypted, timestamped, and can be exported securely." },
  { title: "Full Analytics", description: "Gain insights with trends, detailed reports, and automated defaulter lists." },
];

const architectureSteps = [
  { name: "Camera", icon: <Camera className="size-8" /> },
  { name: "Confidence Gate", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg> },
  { name: "Face Detect", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg> },
  { name: "Preprocess", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="m9 15 3-3 3 3"/></svg> },
  { name: "Extract Features", icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18"/><path d="M18 9-6 15"/><path d="m6 9 12 6"/></svg> },
  { name: "Recognise", icon: <Users className="size-8" /> },
  { name: "Log Attendance", icon: <ClipboardList className="size-8" /> },
];

const techStack = ["Python", "OpenCV", "React", "Node.js", "MongoDB", "Dlib ResNet"];

const researchPapers = [
    { title: "FaceNet: A Unified Embedding for Face Recognition and Clustering", citation: "Schroff, F., Kalenichenko, D., & Philbin, J. (2015)", link: "https://arxiv.org/abs/1503.03832" },
    { title: "Large-Margin-Based Template Matching for Face Recognition", citation: "King, D. E. (2015). Dlib-ml: A Machine Learning Toolkit. JMLR.", link: "http://dlib.net/" },
    { title: "Histograms of Oriented Gradients for Human Detection", citation: "Dalal, N., & Triggs, B. (2005). CVPR.", link: "https://lear.inrialpes.fr/people/triggs/pubs/Dalal-CVPR05.pdf" },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold tracking-tight text-foreground">VISIOATTEND</span>
        </div>
        <nav className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild><Link href="#features">Features</Link></Button>
          <Button variant="ghost" asChild><Link href="#architecture">Architecture</Link></Button>
          <Button variant="ghost" asChild><Link href="#research">Research</Link></Button>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild><Link href="/login">Login</Link></Button>
          <Button asChild><Link href="/login">Dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground">
              Stop Losing <span className="text-primary">9 Minutes</span> Per Class
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
              VISIOATTEND marks attendance automatically using face recognition — before your students finish sitting down.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild><Link href="/login">Login to Dashboard</Link></Button>
              <Button size="lg" variant="outline" asChild><Link href="#features">See How It Works</Link></Button>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    <div className="p-4">
                        <p className="text-4xl font-bold text-primary">93%</p>
                        <p className="text-muted-foreground">Recognition Accuracy</p>
                    </div>
                    <div className="p-4">
                        <p className="text-4xl font-bold text-primary">&lt;1s</p>
                        <p className="text-muted-foreground">Per Person Processing</p>
                    </div>
                    <div className="p-4">
                        <p className="text-4xl font-bold text-primary">$0</p>
                        <p className="text-muted-foreground">Additional Hardware Cost</p>
                    </div>
                    <div className="p-4">
                        <p className="text-4xl font-bold text-primary">100%</p>
                        <p className="text-muted-foreground">Proxy-Free</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="features" className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">An Entirely New Way to Take Attendance</h2>
              <p className="mt-2 text-muted-foreground max-w-xl mx-auto">Focus on teaching, not on roll calls. Our intelligent system handles the rest.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="architecture" className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">System Architecture</h2>
              <p className="mt-2 text-muted-foreground">A robust, multi-stage pipeline ensures accurate and fast recognition.</p>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
                {architectureSteps.map((step, index) => (
                    <div key={index} className="flex flex-col md:flex-row items-center w-full md:w-auto">
                        <div className="flex flex-col items-center text-center p-4 rounded-lg bg-card shadow-sm w-full md:w-32">
                            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary mb-2">
                                {step.icon}
                            </div>
                            <p className="font-semibold text-sm">{step.name}</p>
                        </div>
                        {index < architectureSteps.length - 1 && (
                            <ChevronRight className="h-8 w-8 text-muted-foreground/50 hidden md:block mx-4" />
                        )}
                        {index < architectureSteps.length - 1 && (
                            <svg className="h-8 w-8 text-muted-foreground/50 block md:hidden my-2 rotate-90" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        )}
                    </div>
                ))}
            </div>
          </div>
        </section>

        <section id="tech-stack" className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
                    {techStack.map(tech => (
                        <Badge key={tech} variant="secondary" className="text-sm px-4 py-2">{tech}</Badge>
                    ))}
                </div>
            </div>
        </section>
        
        <section id="research" className="py-20 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Backed by Proven Research</h2>
                    <p className="mt-2 text-muted-foreground">Built upon foundational papers in computer vision and deep learning.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {researchPapers.map((paper, index) => (
                        <Card key={index} className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="text-lg">{paper.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-muted-foreground text-sm italic">"{paper.citation}"</p>
                            </CardContent>
                            <div className="p-6 pt-0">
                                <Button variant="link" asChild className="p-0 h-auto">
                                    <a href={paper.link} target="_blank" rel="noopener noreferrer">Read Paper <ArrowRight className="ml-2 h-4 w-4" /></a>
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>

      <footer className="bg-primary-foreground border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-muted-foreground">
                <p className="font-semibold text-foreground">VISIOATTEND</p>
                <p className="text-sm mt-2">Team: Abhishek Yadav, Aman Mishra, Anav Shukla, Abhigyan Singh</p>
                <p className="text-sm">Guide: Neeraj Chauhan Sir</p>
                <p className="text-xs mt-4">&copy; {new Date().getFullYear()} VISIOATTEND. All rights reserved.</p>
            </div>
        </div>
      </footer>
    </div>
  );
}
