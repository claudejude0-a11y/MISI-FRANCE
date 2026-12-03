/**
 * Fond d'ambiance commun à toutes les pages : photo très atténuée et orbes
 * floues qui dérivent lentement. Tout est en CSS (aucun JavaScript) ; les
 * orbes, coûteuses à afficher, ne sont montrées que sur grand écran, et
 * s'arrêtent si l'utilisateur a choisi de réduire les animations.
 */
import Image from "next/image";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Ambient photo backdrop — fixed, desaturated, very low opacity so content stays legible */}
      <div className="absolute inset-0 hidden opacity-[0.09] grayscale contrast-125 lg:block">
        <Image
          src="/images/bg-ambient.jpg"
          alt=""
          fill
          className="object-cover object-[center_25%]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/40 to-charcoal" />
      <div
        className="misi-drift-a absolute -top-40 hidden lg:block -left-32 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(230,48,48,0.5)_0%,transparent_70%)] opacity-[0.12] blur-[100px]"
      />
      <div
        className="misi-drift-b absolute top-[60vh] hidden lg:block -right-40 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(230,48,48,0.35)_0%,transparent_70%)] opacity-[0.10] blur-[100px]"
      />
      <div
        className="misi-drift-b absolute top-[130vh] hidden lg:block left-[10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(230,48,48,0.3)_0%,transparent_70%)] opacity-[0.08] blur-[100px]"
      />
      {/* Static grain texture for depth */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "160px 160px",
        }}
      />
    </div>
  );
}
