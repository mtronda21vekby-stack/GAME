export function ExperienceFooter({ active }: { active: boolean }) {
  return (
    <footer className="bcExperienceFooter" aria-label="Информация">
      <a href="/privacy" tabIndex={active ? undefined : -1}>О данных</a>
      <a href="/terms" tabIndex={active ? undefined : -1}>Условия</a>
      <a href="/support" tabIndex={active ? undefined : -1}>Поддержка</a>
    </footer>
  );
}

