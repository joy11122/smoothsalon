import type { TeamMember } from '@/data/team';

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  return (
    <div className="group">
      <div className="image-hover aspect-[3/4] mb-6">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="space-y-2">
        <h3 className="font-serif text-xl font-medium group-hover:text-primary transition-colors duration-300">
          {member.name}
        </h3>
        <p className="micro-label">{member.role}</p>
        <p className="text-sm text-muted-foreground">
          {member.specialty}
        </p>
      </div>
    </div>
  );
}
