import type { CSSProperties, ReactNode } from "react";

/**
 * Bande qui défile en continu (CSS seul, sans JavaScript).
 * La liste est rendue deux fois pour boucler sans saut ; la copie est cachée
 * aux lecteurs d'écran et sortie de la navigation au clavier (inert).
 * Pause au survol et au focus ; immobile si l'utilisateur limite les animations.
 */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
}) {
  return (
    <div className="misi-marquee">
      <div
        className={`misi-marquee-track${reverse ? " misi-marquee-reverse" : ""}`}
        style={{ "--misi-marquee-duration": `${duration}s` } as CSSProperties}
      >
        <ul className="misi-marquee-list">{children}</ul>
        <ul className="misi-marquee-list" aria-hidden="true" inert>
          {children}
        </ul>
      </div>
    </div>
  );
}
