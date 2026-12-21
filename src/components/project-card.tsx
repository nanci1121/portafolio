import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
import type { Project } from '@/lib/data';

interface ProjectCardProps {
  project: Project;
}

const steps: { key: 'problem' | 'action' | 'result'; label: string; color: string }[] = [
  { key: 'problem', label: 'Problema', color: 'text-rose-500' },
  { key: 'action', label: 'Qué hice', color: 'text-primary' },
  { key: 'result', label: 'Resultado', color: 'text-emerald-600 dark:text-emerald-400' },
];

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card id={project.slug} className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 scroll-mt-24">
      <CardHeader className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{project.category}</p>
        <CardTitle className="font-headline text-xl text-primary">{project.title}</CardTitle>
        <p className="text-sm font-medium text-foreground">{project.tagline}</p>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        {steps.map(({ key, label, color }) => (
          <div key={key}>
            <h4 className={`text-xs font-bold uppercase tracking-wider ${color}`}>{label}</h4>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project[key]}</p>
          </div>
        ))}
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="secondary">{tech}</Badge>
          ))}
        </div>
        <div className="flex w-full flex-col gap-2">
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="w-full">
              <Button variant="outline" className="w-full">
                <Github className="mr-2 h-4 w-4" />
                Ver código
                <ArrowUpRight className="ml-auto h-4 w-4" />
              </Button>
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="w-full">
              <Button className="w-full">
                Ver demo
                <ArrowUpRight className="ml-auto h-4 w-4" />
              </Button>
            </a>
          )}
          {project.extraLinks?.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="w-full">
              <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground">
                {link.label}
                <ArrowUpRight className="ml-auto h-4 w-4" />
              </Button>
            </a>
          ))}
          {project.privateNote && (
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              {project.privateNote}
            </p>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
