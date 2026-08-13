import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { SITE } from "@/lib/data/site";
import { categorias } from "@/lib/data/categorias";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { withBasePath } from "@/lib/basePath";

export function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-forest text-cream/80">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src={withBasePath("/brand/logo.png")}
            alt="DE AGRO"
            width={520}
            height={191}
            className="h-9 w-auto brightness-0 invert"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            {SITE.tagline}
          </p>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wide text-cream">
            Categorías
          </h4>
          <ul className="mt-4 space-y-2.5">
            {categorias.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/productos?categoria=${c.slug}`}
                  className="text-sm text-cream/60 hover:text-lime-light"
                >
                  {c.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wide text-cream">
            Empresa
          </h4>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/asesoria" className="text-sm text-cream/60 hover:text-lime-light">
                Asesoría
              </Link>
            </li>
            <li>
              <Link href="/marcas" className="text-sm text-cream/60 hover:text-lime-light">
                Marcas
              </Link>
            </li>
            <li>
              <Link href="/quienes-somos" className="text-sm text-cream/60 hover:text-lime-light">
                Quiénes somos
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="text-sm text-cream/60 hover:text-lime-light">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wide text-cream">
            Contacto
          </h4>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-cream/60 hover:text-lime-light"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                WhatsApp DE AGRO
              </a>
            </li>
            <li className="flex items-center gap-2 text-sm text-cream/60">
              <PhoneIcon className="h-4 w-4 shrink-0" />
              {SITE.phone}
            </li>
            <li className="flex items-center gap-2 text-sm text-cream/60">
              <MapPinIcon className="h-4 w-4 shrink-0" />
              {SITE.city}
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/45 sm:flex-row">
          <p>© {new Date().getFullYear()} DE AGRO. Todos los derechos reservados.</p>
          <p>Lo que tu cultivo necesita, nosotros lo conseguimos.</p>
        </Container>
      </div>
    </footer>
  );
}
