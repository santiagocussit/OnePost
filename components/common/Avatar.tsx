import type { User } from "@/types/database.types";

interface AvatarProps {
  profile: User;
}

export function Avatar({ profile }: AvatarProps) {
  const initials = profile.displayName
    .split(" ")
    .map((part: string) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md border bg-muted text-sm font-semibold text-muted-foreground">
      {initials}
    </div>
  );
}
