import { auth } from "@/auth";
import { CtaButton } from "@/components/site/cta-button";
import { HeroBrandLogo } from "@/components/site/hero-brand-logo";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { joinWishlistAction } from "@/components/site/actions";
import { getHeroContent } from "@/lib/hero-content";
import { getHeroBanners } from "@/lib/hero-banners";
import { getSiteBranding } from "@/lib/branding";
import { resolvePublicAssetUrl } from "@/lib/assets-url";
import { isGifUrl } from "@/lib/hero-media";

export async function Hero() {
  const [content, banners, session, branding] = await Promise.all([
    getHeroContent(),
    getHeroBanners(),
    auth().catch(() => null),
    getSiteBranding(),
  ]);

  if (!content) {
    return <div id="daftar" className="sr-only" />;
  }

  const isLoggedIn = Boolean(session?.user?.email);
  const isWishlistCta =
    content.primaryCtaUrl === "#daftar" ||
    content.primaryCtaUrl === "#wishlist";

  const secondary =
    content.secondaryCtaLabel &&
    content.secondaryCtaUrl &&
    content.secondaryCtaUrl !== "#"
      ? { label: content.secondaryCtaLabel, href: content.secondaryCtaUrl }
      : null;

  const resolvedVideoSrc =
    resolvePublicAssetUrl(content.videoSrc) || content.videoSrc;
  const resolvedPosterSrc =
    resolvePublicAssetUrl(content.poster) ||
    content.poster ||
    "/media/baren-village-keyart.jpg";
  const isGifBackground = isGifUrl(content.videoSrc);

  return (
    <section className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-ink pt-20">
      {isGifBackground ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={resolvedVideoSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
      ) : (
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={resolvedPosterSrc}
          aria-hidden="true"
        >
          <source src={resolvedVideoSrc} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#2f180a]/90 via-[#2f180a]/65 to-[#2f180a]/95" />
      <div className="container-baren flex flex-col items-center py-14 text-center lg:py-20">
        <HeroBrandLogo
          src={branding.logoSrc}
          alt={`Logo ${branding.brandName}`}
        />

        <h1 className="mt-6 max-w-3xl text-xl font-black uppercase tracking-wide text-[#faf6ee] drop-shadow-sm sm:text-2xl">
          {content.title}
        </h1>
        {content.subtitle ? (
          <p className="mt-3 max-w-2xl text-base font-medium leading-relaxed text-[#faf6ee]/90 sm:text-lg">
            {content.subtitle}
          </p>
        ) : (
          <p className="mt-3 max-w-2xl text-base font-medium leading-relaxed text-[#faf6ee]/90 sm:text-lg">
            Lari, sembunyi, dan rebut benteng lawan bersama sahabatmu!
          </p>
        )}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {isWishlistCta ? (
            isLoggedIn ? (
              <CtaButton href="#unduh" variant="ember">
                SUDAH TERDAFTAR
              </CtaButton>
            ) : (
              <form action={joinWishlistAction} className="inline-flex">
                <CtaButton type="submit" variant="ember">
                  {content.primaryCtaLabel}
                </CtaButton>
              </form>
            )
          ) : (
            <CtaButton href={content.primaryCtaUrl} variant="ember">
              {content.primaryCtaLabel}
            </CtaButton>
          )}
          {secondary ? (
            <CtaButton href={secondary.href} variant="ghost">
              {secondary.label}
            </CtaButton>
          ) : null}
        </div>
        <div id="daftar" className="mt-14 w-full border-t border-sand/15 pt-6">
          <p className="eyebrow text-sand/50">Tersedia di</p>
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            <li className="font-display text-lg font-bold uppercase tracking-wide text-sand/70">
              PC <span className="text-ember">(Segera Hadir)</span>
            </li>
          </ul>
        </div>
        <HeroCarousel banners={banners} />
      </div>
    </section>
  );
}
