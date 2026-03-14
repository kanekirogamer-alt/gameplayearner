import { useEffect, useState, useRef } from "react";

const names = [
  "Laura M.", "Lena K.", "Emma S.", "Sophie B.", "Anna V.",
  "Mira D.", "Nina T.", "Lea W.", "Luisa P.", "Jana R.",
  "Lisa G.", "Clara H.", "Hannah J.", "Nora F.", "Elara L.",
  "Finn K.", "Lukas N.", "Noah M.", "Leon B.", "Tim D.",
  "Felix S.", "Maxim W.", "Jonas K.", "Theo V.", "Kai R.",
  "Jona G.", "Liam H.", "Elias T.", "Ben P.", "Mats C.",
  "Oscar W.", "Isabella B.", "Charlotte S.", "Amelia M.", "Ella T.",
  "Olivia K.", "Ava D.", "Mila G.", "Marie V.", "Luna N.",
  "Louis B.", "Samuel M.", "Victor P.", "Oskar H.", "Paul L.",
  "Jakob K.", "Carl S.", "Otto W.", "Henry T.", "August D.",
  "Fiona R.", "Lola B.", "Zoe M.", "Hanna V.", "Paulina K.",
  "Kira S.", "Maike H.", "Maja P.", "Sabine W.", "Jens D.",
];

const getRandomName = (excludeNames: string[] = []): string => {
  let name: string;
  do {
    name = names[Math.floor(Math.random() * names.length)];
  } while (excludeNames.includes(name));
  return name;
};

const randomAmount = () => Math.floor(Math.random() * 241) + 60;

const randomActivityMessage = () => {
  const amount = randomAmount();
  return `Heeft ${amount}€ ontvangen door aanbiedingen te voltooien`;
};

const formatElapsed = (seconds: number) => {
  if (seconds < 60) return `${seconds}s geleden`;
  return `${Math.floor(seconds / 60)}m geleden`;
};

interface ClaimEntry {
  name: string;
  activity: string;
  createdAt: number;
}

const RecentClaims = () => {
  const [claims, setClaims] = useState<ClaimEntry[]>([]);
  const [, setTick] = useState(0);
  const intervalRef = useRef<number>();

  useEffect(() => {
    const now = Date.now();
    const usedNames: string[] = [];
    const initial: ClaimEntry[] = Array.from({ length: 3 }, (_, i) => {
      const name = getRandomName(usedNames);
      usedNames.push(name);
      return {
        name,
        activity: randomActivityMessage(),
        createdAt: now - (i + 1) * 7000,
      };
    });
    setClaims(initial);

    const addClaim = () => {
      setClaims((prev) => {
        const currentNames = prev.slice(0, 4).map(c => c.name);
        const newName = getRandomName(currentNames);
        return [
          { name: newName, activity: randomActivityMessage(), createdAt: Date.now() },
          ...prev.slice(0, 4),
        ];
      });
      intervalRef.current = window.setTimeout(addClaim, 5000 + Math.random() * 2000);
    };
    intervalRef.current = window.setTimeout(addClaim, 5000 + Math.random() * 2000);

    const tickInterval = setInterval(() => setTick((t) => t + 1), 1000);

    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
      clearInterval(tickInterval);
    };
  }, []);

  return (
    <div className="px-6 mt-6 pb-10">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Recente Uitbetalingen
      </h3>
      <div className="space-y-2">
        {claims.map((claim, i) => {
          const elapsed = Math.max(0, Math.round((Date.now() - claim.createdAt) / 1000));
          return (
            <div
              key={`${claim.name}-${claim.createdAt}`}
              className={`flex items-center justify-between py-2.5 px-4 rounded-xl bg-card border border-border ${i === 0 ? "fade-in" : ""}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-sm font-semibold text-accent-foreground">
                  {claim.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{claim.name}</p>
                  <p className="text-xs text-muted-foreground">{claim.activity}</p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{elapsed < 2 ? "Zojuist" : formatElapsed(elapsed)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentClaims;
