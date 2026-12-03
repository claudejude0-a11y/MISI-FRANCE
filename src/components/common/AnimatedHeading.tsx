import type { ReactNode } from "react";

/**
 * Titre avec apparition au défilement, en CSS pur (classe « misi-reveal »).
 * Le texte est rendu tel quel dans le HTML : rien n'attend le JavaScript.
 * `mode` et `delayIn` sont gardés pour compatibilité et ignorés.
 */
export function AnimatedHeading({
  tag: Tag = "h2",
  children,
  className,
}: {
  tag?: "h1" | "h2" | "h3" | "h4";
  children: ReactNode;
  className?: string;
  mode?: "once" | "always" | "forward";
  delayIn?: number;
}) {
  return <Tag className={className ? `misi-reveal ${className}` : "misi-reveal"}>{children}</Tag>;
}
