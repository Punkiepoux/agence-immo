import { cn } from "@/lib/utils";

const DPE_LEVELS = [
  { grade: "A", color: "bg-green-600", label: "Excellent" },
  { grade: "B", color: "bg-green-500", label: "Très bon" },
  { grade: "C", color: "bg-yellow-400", label: "Bon" },
  { grade: "D", color: "bg-yellow-500", label: "Moyen" },
  { grade: "E", color: "bg-orange-400", label: "Insuffisant" },
  { grade: "F", color: "bg-orange-500", label: "Très insuffisant" },
  { grade: "G", color: "bg-red-500", label: "Mauvais" },
];

interface DpeDisplayProps {
  grade: string | null;
  className?: string;
}

export function DpeDisplay({ grade, className }: DpeDisplayProps) {
  if (!grade) {
    return (
      <div className={cn("text-sm text-muted-foreground", className)}>
        DPE non communiqué
      </div>
    );
  }

  const normalizedGrade = grade.toUpperCase();

  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-sm font-medium">Diagnostic de Performance Énergétique</p>
      <div className="flex flex-col gap-1">
        {DPE_LEVELS.map((level) => {
          const isActive = level.grade === normalizedGrade;
          const widthPercentage = 40 + (DPE_LEVELS.indexOf(level) * 10);

          return (
            <div key={level.grade} className="flex items-center gap-2">
              <div
                className={cn(
                  "h-6 flex items-center justify-between px-2 rounded-r-sm text-xs font-bold transition-all",
                  level.color,
                  isActive ? "text-white ring-2 ring-offset-1 ring-foreground" : "text-white/80"
                )}
                style={{ width: `${widthPercentage}%` }}
              >
                <span>{level.grade}</span>
                {isActive && <span className="text-[10px] font-normal">{level.label}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Compact version for cards
export function DpeBadge({ grade }: { grade: string | null }) {
  if (!grade) return null;

  const normalizedGrade = grade.toUpperCase();
  const level = DPE_LEVELS.find((l) => l.grade === normalizedGrade);

  if (!level) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center w-8 h-8 rounded text-white font-bold text-sm",
        level.color
      )}
    >
      {normalizedGrade}
    </span>
  );
}
