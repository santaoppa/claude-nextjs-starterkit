import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const NAV_ITEMS = [
  { href: "#home", label: "홈" },
  { href: "#about", label: "소개" },
  { href: "#docs", label: "문서" },
];

export function Header() {
  return (
    <header className="bg-background/80 sticky top-0 z-40 flex items-center justify-between border-b px-6 py-4 backdrop-blur">
      <div className="flex items-center gap-8">
        <span className="text-lg font-semibold">Starter Kit</span>

        <nav className="hidden items-center gap-6 sm:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />

        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon-sm" className="sm:hidden" />
            }
          >
            <Menu />
            <span className="sr-only">메뉴 열기</span>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Starter Kit</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {NAV_ITEMS.map((item) => (
                <SheetClose
                  key={item.href}
                  nativeButton={false}
                  render={<a href={item.href} />}
                  className="hover:bg-accent rounded-md px-2 py-2 text-sm font-medium"
                >
                  {item.label}
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
