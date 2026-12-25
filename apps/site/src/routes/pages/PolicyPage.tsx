import React from "react";
import { SiteHeader } from "../../components/SiteHeader";
import "./information.css";

type PolicyPageProps = {
  name: "terms" | "privacy";
  title: string;
  introduction: string;
  sections: { title: string; body: React.ReactNode }[];
};

export function PolicyPage({ name, title, introduction, sections }: PolicyPageProps) {
  return (
    <div className="bcInfo">
      <SiteHeader active={name} />
      <main className="bcInfoSheet bcPolicy">
        <h1>{title}</h1>
        <div className="bcInfoColumns">
          <div className="bcPolicyLead">
            <p>{introduction}</p>
            <nav className="bcInfoActions" aria-label="Другие разделы">
              {name === "privacy" ? (
                <a href="/terms">Условия использования <span aria-hidden="true">↗</span></a>
              ) : (
                <a href="/privacy">Конфиденциальность <span aria-hidden="true">↗</span></a>
              )}
              <a href="/support">Поддержка <span aria-hidden="true">↗</span></a>
            </nav>
          </div>
          <div>
            {sections.map(({ title, body }, index) => (
              <section key={title}>
                <span aria-hidden="true" className="bcInfoIndex">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{title}</h2>
                  <p>{body}</p>
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
