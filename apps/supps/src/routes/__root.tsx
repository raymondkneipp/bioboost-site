import {
  createRootRoute,
  HeadContent,
  Link,
  Scripts,
} from "@tanstack/react-router"
import { Footer } from "@workspace/ui/components/footer"
import {
  Logo,
  LogoBrand,
  LogoIcon,
  LogoProduct,
} from "@workspace/ui/components/logo"
import appCss from "@workspace/ui/globals.css?url"
import { env } from "@/env"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Personalized Supplement Blends | BioBoost",
      },
      {
        name: "description",
        content:
          "Personalized supplement blends from BioBoost: pick your ingredients and amounts, no proprietary blends, no more DIY. Coming soon.",
      },
      {
        name: "keywords",
        content:
          "supplements, personalized supplements, bioboost, performance, fitness, health, custom supplements",
      },
      {
        property: "og:title",
        content: "Personalized Supplement Blends | BioBoost",
      },
      {
        property: "og:description",
        content:
          "Personalized supplement blends: pick your ingredients and amounts. No proprietary blends. Coming soon.",
      },
      {
        property: "og:image",
        content: "/supplements.png",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Personalized Supplement Blends | BioBoost",
      },
      {
        name: "twitter:description",
        content:
          "Personalized supplement blends are coming soon. No proprietary blends or DIY measuring.",
      },
      {
        name: "twitter:image",
        content: "/supplements.png",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        type: "image/x-icon",
        sizes: "32x32",
      },
      {
        rel: "icon",
        href: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        rel: "icon",
        href: "/favicon-96x96.png",
        type: "image/png",
        sizes: "96x96",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "manifest",
        href: "/site.webmanifest",
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="fixed top-0 inset-x-0 z-20 bg-background/75 backdrop-blur-sm">
          <div className="container py-4 md:py-6">
            <Logo as="a" href={env.VITE_WEB_URL}>
              <LogoIcon />
              <LogoBrand />
              <LogoProduct as={Link} to="/">
                Supplements
              </LogoProduct>
            </Logo>
          </div>
        </header>
        <main className="flex flex-col gap-12">{children}</main>
        <Footer homeHref={env.VITE_WEB_URL} />
        <Scripts />
      </body>
    </html>
  )
}
