"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { SdkBrandLogo } from "@/components/sdk-brand-logo"
import { ButtonLink, SmartLink } from "@/components/shared/primitives"
import { SDK_NAV } from "@/lib/sdk-content"
import { loginLink, registerLink } from "@/lib/sdk-links"
import { cn } from "@/lib/utils"

export function SdkSiteHeader({ activePage }: { activePage?: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isActive = (href: string) => activePage === href || (href !== "/" && activePage?.startsWith(`${href}/`))

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-primary focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:uppercase focus:text-foreground"
      >
        Skip to content
      </a>
      <div
        className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[padding,background-color,border-color] duration-300 ease-out",
        scrolled || open
          ? "border-border/70 bg-background/95 py-4"
          : "border-transparent bg-transparent py-6 md:py-10",
      )}
    >
      <header className="container flex items-center justify-between gap-6">
        <Link href="/" aria-label="Atai SDK home" onClick={() => setOpen(false)}>
          <SdkBrandLogo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-x-7 xl:flex">
          {SDK_NAV.map((item) => (
            <SmartLink
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "text-sm uppercase transition-colors duration-150 ease-out hover:text-foreground",
                isActive(item.href) ? "text-foreground" : "text-foreground/75",
              )}
            >
              {item.label}
            </SmartLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={loginLink()}
            className="hidden text-sm uppercase text-primary transition-colors duration-150 ease-out hover:text-primary/80 xl:inline"
          >
            Sign in
          </a>
          <ButtonLink href={registerLink()} size="xs" className="max-sm:hidden">
            Start building free
          </ButtonLink>

          <Dialog.Root modal={false} open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="p-2 text-foreground xl:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-x-0 top-0 z-40 h-svh overflow-y-auto bg-background/95 pt-28 pb-12"
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <nav aria-label="Mobile" className="container flex flex-col gap-2">
                  {SDK_NAV.map((item) => (
                    <SmartLink
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="py-2 text-xl uppercase text-foreground/70 transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </SmartLink>
                  ))}
                  <div className="mt-6 flex flex-col items-start gap-6">
                    <a href={loginLink()} className="py-2 text-xl uppercase text-primary hover:text-primary/80">
                      Sign in
                    </a>
                    <ButtonLink href={registerLink()} size="sm">
                      Start building free
                    </ButtonLink>
                  </div>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
      </div>
    </>
  )
}
