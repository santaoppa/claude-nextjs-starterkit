const NAV_ITEMS = [
  { href: "#home", label: "홈" },
  { href: "#about", label: "소개" },
  { href: "#docs", label: "문서" },
];

export function Footer() {
  return (
    <footer className="border-t px-6 py-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <span className="text-sm font-semibold">Starter Kit</span>

        <nav className="flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Starter Kit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
