
import { HeroSection } from '@/components/hero-section';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { SkillsShowcase } from '@/components/skills-showcase';
import { ProjectCard } from '@/components/project-card';
import { Button } from '@/components/ui/button';
import { projects, skills, contactInfo } from '@/lib/data';
import { Mail, Linkedin, Github, Briefcase, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import type { Project, Skill } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';


type ProjectWithDescription = Project & {
  description: string;
};

export default async function Home() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');
  const projectsWithDescriptions: ProjectWithDescription[] = projects.map(project => ({
    ...project,
    description: project.fallbackDescription,
  }));

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Dynamic Hero Section with Video Backdrop and Image Montage */}
        <HeroSection profileImageUrl={profileImage?.imageUrl} />

        {/* About Me Section */}
        <section id="about" className="bg-card/60 backdrop-blur-sm py-20 sm:py-28 border-b border-border/40 relative">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Profile Portrait Showcase */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group w-full max-w-[360px] aspect-square">
                  {/* Decorative Glow */}
                  <div className="absolute -inset-2 bg-gradient-to-r from-primary to-accent rounded-3xl blur-lg opacity-30 group-hover:opacity-60 transition duration-500" />
                  
                  <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl bg-card">
                    {profileImage && (
                      <Image
                        src={profileImage.imageUrl}
                        alt={profileImage.description}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={profileImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4 text-left">
                      <p className="text-xs uppercase tracking-wider font-semibold text-accent">Ingeniero de Software</p>
                      <p className="text-lg font-bold text-foreground">Venancio Morales Valle</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Conóceme más</span>
                  <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-1">
                    Experiencia técnica sólida y pasión por la innovación
                  </h2>
                </div>

                <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                  Soy <strong className="text-foreground font-semibold">Venancio Morales</strong>, Ingeniero de Software con más de 5 años de trayectoria práctica. Mi experiencia en Huayi me ha permitido perfeccionar habilidades en el diseño y despliegue de aplicaciones de alta confiabilidad, así como en la optimización de procesos operativos.
                </p>

                <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                  Actualmente integro desarrollo full-stack, DevOps y tecnologías emergentes de Inteligencia Artificial para crear soluciones automatizadas, escalables y con alto impacto de negocio.
                </p>

                {/* Highlight Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-background/60 border border-border flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">5+ Años de Experiencia</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">Software robusto, administración de sistemas y redes.</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-background/60 border border-border flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-accent/10 text-accent shrink-0">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">Especialización en IA & Cloud</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">Modelos LLM, OCR inteligente, Docker y microservicios.</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Mi Stack Tecnológico
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Mi experiencia abarca una amplia gama de tecnologías y herramientas. Esto me permite adaptarme rápidamente a diferentes entornos y proyectos, garantizando siempre la mejor solución técnica.
              </p>
            </div>
            <SkillsShowcase skills={skills} />
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="bg-card py-20 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Proyectos Destacados en GitHub
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Cada proyecto es un reflejo de mi compromiso con la calidad y la innovación. Explora mi código y descubre mi enfoque para resolver problemas complejos.
              </p>
            </div>
            <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {projectsWithDescriptions.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 sm:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Conéctate conmigo
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Estoy abierto a nuevas oportunidades y colaboraciones. Si te interesa mi perfil o tienes un proyecto en mente, no dudes en contactarme.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
                <a href={`mailto:${contactInfo.email}`}>
                  <Button variant="outline" size="lg">
                    <Mail className="mr-2 h-5 w-5" />
                    {contactInfo.email}
                  </Button>
                </a>
                <div className="flex items-center justify-center gap-4">
                  <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="icon" aria-label="LinkedIn">
                      <Linkedin className="h-7 w-7 text-muted-foreground hover:text-primary" />
                    </Button>
                  </a>
                  <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="icon" aria-label="GitHub">
                      <Github className="h-7 w-7 text-muted-foreground hover:text-primary" />
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
