import { platformGames } from "../../lib/platformGames";

export function WorldIndex({ active }: { active: boolean }) {
  return (
    <nav className="bcExperienceWorldIndex" aria-label="Игры BLACKCROWN">
      {platformGames.map(({ id, title, href }) => (
        <a key={id} href={href} tabIndex={active ? undefined : -1}>{title}</a>
      ))}
    </nav>
  );
}
