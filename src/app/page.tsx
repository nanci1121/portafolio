import { HeroSection } from '@/components/hero-section';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { SkillsShowcase } from '@/components/skills-showcase';
import { ProjectCard } from '@/components/project-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  aboutHighlights,
  aboutParagraphs,
  contactInfo,
  featuredProjects,
  otherProjects,
  profile,
  skillGroups,
} from '@/lib/data';
import { ArrowUpRight, Bot, FileDown, FlaskConical, Github, Linkedin, Lock, Mail, Server } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const highlightIcons = [Server, Bot, FlaskConical];

export default function Home() {
  const profileImage = PlaceHolderImages.find((p) => p.id === 'profile-picture');
  const mailto = `mailto:${contactInfo.email}?subject=${encodeURIComponent('Contacto desde tu portafolio')}`;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection profileImageUrl={profileImage?.imageUrl} />

        {/* Sobre mí */}
        <section id="about" className="bg-card/60 backdrop-blur-sm py-20 sm:py-28 border-b border-border/40 relative scroll-mt-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-full max-w-[300px] aspect-square">
                  <div className="absolute -inset-2 bg-gradient-to-r from-primary to-accent rounded-3xl blur-lg opacity-30" />
                  <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl bg-card">
                    {profileImage && (
                      <Image
                        src={profileImage.imageUrl}
                        alt={profileImage.description}
                        fill
                        sizes="(max-width: 768px) 100vw, 300px"
                        className="object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Sobre mí</span>
                  <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-1">
                    Del servidor a la interfaz: resuelvo el problema completo
                  </h2>
                </div>

                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {aboutHighlights.map((item, i) => {
                    const Icon = highlightIcons[i % highlightIcons.length];
                    return (
                      <div key={item.title} className="p-4 rounded-xl bg-background/60 border border-border">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-lg bg-primary/10 text-primary shrink-0">
                            <Icon className="h-4 w-4" />
                          </div>
                          <h3 className="font-semibold text-sm text-foreground">{item.title}</h3>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{item.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Casos de estudio */}
        <section id="portfolio" className="bg-card py-20 sm:py-24 scroll-mt-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Casos de estudio
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Seis proyectos contados como problema, lo que hice y el resultado. La mayoría nació de una necesidad real en el trabajo o en casa.
              </p>
            </div>
            <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>

            <div className="mx-auto mt-20 max-w-5xl">
              <h3 className="font-headline text-2xl font-bold tracking-tight text-foreground text-center">
                Más herramientas que he construido
              </h3>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {otherProjects.map((project) => (
                  <li key={project.title} className="rounded-xl border border-border bg-background/60 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-semibold text-foreground">{project.title}</h4>
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary hover:underline"
                        >
                          Código <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                          <Lock className="h-3.5 w-3.5" /> Privado
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{project.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-[11px] font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 text-center">
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline">
                    <Github className="mr-2 h-4 w-4" />
                    Ver todos mis repositorios
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stack */}
        <section id="skills" className="py-20 sm:py-24 scroll-mt-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Stack con el que trabajo
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Tecnologías que he usado en proyectos propios o en producción, agrupadas por área.
              </p>
            </div>
            <SkillsShowcase groups={skillGroups} />
          </div>
        </section>

        {/* Contacto */}
        <section id="contact" className="bg-card py-20 sm:py-28 scroll-mt-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                ¿Hablamos?
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Si buscas a alguien que entienda tanto el servidor como el código, o quieres llevar IA a tu empresa sin sacar los datos de casa, escríbeme. Respondo en [24–48 h].
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{profile.location}</p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href={mailto}>
                  <Button size="lg">
                    <Mail className="mr-2 h-5 w-5" />
                    {contactInfo.email}
                  </Button>
                </a>
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline">
                    <Linkedin className="mr-2 h-5 w-5" />
                    LinkedIn
                  </Button>
                </a>
                {contactInfo.cvUrl && (
                  <a href={contactInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline">
                      <FileDown className="mr-2 h-5 w-5" />
                      Descargar CV
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
