import Link from "next/link";
import { Fragment } from "react";

import { interventionTypes } from "@/lib/interventions-data";

const linkClass = "text-white/80 underline decoration-white/20 underline-offset-2 hover:text-red-light";

/**
 * « Vérification préventive des extincteurs et du désenfumage. », chaque équipement renvoyant à sa prestation.
 * Les plans d'évacuation ne se « vérifient » pas : ils ont leur propre phrase (« Réalisation des plans d'évacuation. »).
 */
export function InterventionSentence({ types, lower = false }: { types: string[]; lower?: boolean }) {
  const hasPlans = types.includes("plans");
  const parts = types.filter((t) => t !== "plans").map((t) => interventionTypes[t]).filter(Boolean);
  const plans = interventionTypes.plans;
  const plansSentence = hasPlans && plans && (
    <>
      {parts.length > 0 ? "Réalisation" : lower ? "réalisation" : "Réalisation"}{" "}
      <Link href={plans.href} className={linkClass}>
        {plans.text}
      </Link>
      .
    </>
  );
  if (parts.length === 0) return <>{plansSentence}</>;
  return (
    <>
      {lower ? "vérification préventive" : "Vérification préventive"}{" "}
      {parts.map((p, i) => (
        <Fragment key={p.href + i}>
          {i > 0 && (i === parts.length - 1 ? " et " : ", ")}
          <Link href={p.href} className={linkClass}>
            {p.text}
          </Link>
        </Fragment>
      ))}
      .{plansSentence && <> {plansSentence}</>}
    </>
  );
}
