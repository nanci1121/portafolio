"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  ArrowRight, 
  Code2, 
  Terminal, 
  CheckCircle2, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause,
  Layers,
  Cpu
} from "lucide-react";

interface HeroSectionProps {
  profileImageUrl?: string;
}

export function HeroSection({ profileImageUrl = "/retrato_profesional_inventado.jpg" }: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16 lg:py-24 border-b border-border/40">
      {/* Video Background Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none -z-20">
        <video
          ref={videoRef}
          src="/video_638253.mp4"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover scale-105 filter brightness-[0.75] contrast-[1.1] transition-all duration-700"
        />
      </div>

      {/* Modern Gradient & Vignette Masks for Visual Elegance */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/90 via-background/70 to-background backdrop-blur-[2px]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-background/90" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="tracking-wide">Disponible para nuevos proyectos e ingeniería</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                Hola, soy{" "}
                <span className="bg-gradient-to-r from-primary via-indigo-500 to-accent bg-clip-text text-transparent">
                  Venancio Morales
                </span>
              </h1>
              <p className="font-headline text-xl sm:text-2xl font-medium text-foreground/90 flex items-center justify-center lg:justify-start gap-2 pt-1">
                <Terminal className="h-5 w-5 text-primary inline-block" />
                Ingeniero de Software & Full Stack
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Transformando ideas en arquitecturas digitales sólidas y eficientes. Más de 5 años creando aplicaciones robustas, automatización de infraestructuras, DevOps y soluciones inteligentes con IA.
            </p>

            {/* Key Highlights Micro-tags */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-md bg-secondary/80 text-secondary-foreground border border-border">
                <Cpu className="h-3.5 w-3.5 text-primary" /> IA & Machine Learning
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-md bg-secondary/80 text-secondary-foreground border border-border">
                <Layers className="h-3.5 w-3.5 text-accent" /> Full Stack & Cloud
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-md bg-secondary/80 text-secondary-foreground border border-border">
                <Code2 className="h-3.5 w-3.5 text-emerald-500" /> DevOps & Automatización
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link href="#portfolio" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/25 group">
                  <span>Ver proyectos destacados</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="#contact" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto backdrop-blur-md bg-background/50 hover:bg-card border-border/80">
                  Contactar
                </Button>
              </Link>
            </div>

            {/* Video Controls (Discreet) */}
            <div className="flex items-center justify-center lg:justify-start gap-2 pt-2 text-xs text-muted-foreground/80">
              <span className="text-[11px] opacity-70 mr-1">Fondo multimedia interactivo:</span>
              <button
                onClick={togglePlay}
                className="p-1.5 rounded-full bg-background/60 hover:bg-background border border-border/60 transition-colors"
                title={isPlaying ? "Pausar video" : "Reproducir video"}
                aria-label="Control de reproducción"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={toggleMute}
                className="p-1.5 rounded-full bg-background/60 hover:bg-background border border-border/60 transition-colors"
                title={isMuted ? "Activar audio" : "Silenciar audio"}
                aria-label="Control de volumen"
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {/* Right Column: Dynamic Hero Visual Montage */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/4.8] flex items-center justify-center">
              
              {/* Outer Glow & Ambient Ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-indigo-500 to-accent rounded-3xl blur-xl opacity-40 animate-pulse -z-10" />
              
              {/* Main Card Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/20 dark:border-white/10 bg-card/60 backdrop-blur-xl shadow-2xl flex flex-col justify-between p-3.5">
                
                {/* Visual Media Showcase with Video & Photo Layering */}
                <div className="relative w-full h-[78%] rounded-xl overflow-hidden group shadow-inner">
                  {/* Photo Frame */}
                  <Image
                    src={profileImageUrl}
                    alt="Venancio Morales"
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    priority
                  />

                  {/* High-tech Gradient Shine Effect on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Floating In-Image Badge (Top Left) */}
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
                    <Sparkles className="h-3 w-3 text-amber-400" />
                    <span>Senior Software Dev</span>
                  </div>

                  {/* Floating In-Image Badge (Bottom Left) */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-sm font-bold tracking-tight">Venancio Morales Valle</div>
                    <div className="text-xs text-white/80 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400 inline" />
                      Ingeniería & Soluciones Cloud
                    </div>
                  </div>
                </div>

                {/* Bottom Glass Card Metrics Montage */}
                <div className="h-[20%] grid grid-cols-2 gap-2 mt-2">
                  <div className="flex flex-col justify-center items-center px-3 py-1.5 rounded-lg bg-background/50 backdrop-blur-md border border-border/50">
                    <span className="text-lg font-bold text-primary leading-tight">5+ Años</span>
                    <span className="text-[11px] text-muted-foreground leading-tight">Experiencia Práctica</span>
                  </div>
                  <div className="flex flex-col justify-center items-center px-3 py-1.5 rounded-lg bg-background/50 backdrop-blur-md border border-border/50">
                    <span className="text-lg font-bold text-accent leading-tight">100%</span>
                    <span className="text-[11px] text-muted-foreground leading-tight">Compromiso & Calidad</span>
                  </div>
                </div>

              </div>

              {/* Floating Orbiting Badge 1 (Top Right) */}
              <div className="absolute -top-4 -right-4 sm:-right-5 bg-card/90 backdrop-blur-md border border-primary/30 px-3 py-2 rounded-xl shadow-xl flex items-center gap-2 transform hover:scale-105 transition-transform duration-300">
                <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                  <Cpu className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Especialidad</p>
                  <p className="text-xs font-semibold text-foreground">Next.js & Python IA</p>
                </div>
              </div>

              {/* Floating Orbiting Badge 2 (Bottom Left) */}
              <div className="absolute -bottom-4 -left-4 sm:-left-5 bg-card/90 backdrop-blur-md border border-accent/30 px-3 py-2 rounded-xl shadow-xl flex items-center gap-2 transform hover:scale-105 transition-transform duration-300">
                <div className="p-1.5 rounded-lg bg-accent/10 text-accent">
                  <Terminal className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Infraestructura</p>
                  <p className="text-xs font-semibold text-foreground">Docker & Servidores</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
