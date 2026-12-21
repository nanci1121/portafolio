"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Terminal, Pause, Play, Layers, Cpu, Server, MapPin } from "lucide-react";
import { contactInfo, heroStats, profile } from "@/lib/data";

interface HeroSectionProps {
  profileImageUrl?: string;
}

const focusTags = [
  { icon: Cpu, label: "IA local (Ollama, RAG, MCP)", color: "text-primary" },
  { icon: Layers, label: "Full-stack TypeScript y Python", color: "text-accent" },
  { icon: Server, label: "Sistemas, Docker y automatización", color: "text-emerald-500" },
];

export function HeroSection({ profileImageUrl = "/retrato_profesional_inventado.jpg" }: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) videoRef.current.pause();
    else videoRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const mailto = `mailto:${contactInfo.email}?subject=${encodeURIComponent("Contacto desde tu portafolio")}`;

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16 lg:py-24 border-b border-border/40">
      {/* Vídeo de fondo decorativo (sin audio) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none -z-20" aria-hidden="true">
        <video
          ref={videoRef}
          src="/video_638253.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 filter brightness-[0.75] contrast-[1.1]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/90 via-background/75 to-background backdrop-blur-[2px]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-background/90" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="tracking-wide">Abierto a nuevas oportunidades</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                <span className="bg-gradient-to-r from-primary via-indigo-500 to-accent bg-clip-text text-transparent">
                  {profile.name}
                </span>
              </h1>
              <p className="font-headline text-xl sm:text-2xl font-medium text-foreground/90 flex items-center justify-center lg:justify-start gap-2 pt-1">
                <Terminal className="h-5 w-5 text-primary inline-block" />
                {profile.role}
              </p>
            </div>

            <p className="text-lg sm:text-xl text-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              {profile.valueProposition}
            </p>
            <p className="text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {profile.summary}
            </p>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-1">
              {focusTags.map(({ icon: Icon, label, color }) => (
                <span key={label} className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-md bg-secondary/80 text-secondary-foreground border border-border">
                  <Icon className={`h-3.5 w-3.5 ${color}`} /> {label}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a href="#portfolio" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto font-semibold shadow-lg shadow-primary/25 group">
                  Ver casos de estudio
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <a href={mailto} className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto backdrop-blur-md bg-background/50 hover:bg-card border-border/80">
                  <Mail className="mr-2 h-4 w-4" />
                  Escríbeme
                </Button>
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3 pt-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {profile.location}
              </span>
              <button
                onClick={togglePlay}
                className="ml-auto lg:ml-2 p-1.5 rounded-full bg-background/60 hover:bg-background border border-border/60 transition-colors"
                aria-label={isPlaying ? "Pausar vídeo de fondo" : "Reanudar vídeo de fondo"}
                title={isPlaying ? "Pausar vídeo de fondo" : "Reanudar vídeo de fondo"}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/4.8] flex items-center justify-center">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-indigo-500 to-accent rounded-3xl blur-xl opacity-30 -z-10" />

              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/20 dark:border-white/10 bg-card/60 backdrop-blur-xl shadow-2xl flex flex-col justify-between p-3.5">
                <div className="relative w-full h-[78%] rounded-xl overflow-hidden group shadow-inner">
                  <Image
                    src={profileImageUrl}
                    alt={`Retrato de ${profile.fullName}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-sm font-bold tracking-tight">{profile.fullName}</div>
                    <div className="text-xs text-white/80">Sistemas · Desarrollo · IA local</div>
                  </div>
                </div>

                <div className="h-[20%] grid grid-cols-2 gap-2 mt-2">
                  {heroStats.map((stat) => (
                    <div key={stat.label} className="flex flex-col justify-center items-center px-3 py-1.5 rounded-lg bg-background/50 backdrop-blur-md border border-border/50 text-center">
                      <span className="text-lg font-bold text-primary leading-tight">{stat.value}</span>
                      <span className="text-[11px] text-muted-foreground leading-tight">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
