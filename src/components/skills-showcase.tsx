import { Badge } from './ui/badge';
import type { SkillGroup } from '@/lib/data';

interface SkillsShowcaseProps {
  groups: SkillGroup[];
}

export function SkillsShowcase({ groups }: SkillsShowcaseProps) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((group) => (
        <div key={group.category} className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-headline text-sm font-bold uppercase tracking-wider text-primary">{group.category}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <Badge key={item} variant="secondary" className="font-medium">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
