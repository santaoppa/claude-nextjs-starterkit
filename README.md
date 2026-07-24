# Claude Next.js Starter Kit

웹 개발을 빠르게 시작할 수 있는 Next.js starter kit입니다.

## 기술 스택

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (`tailwind.config.js` 없이 CSS 기반 `@theme` 설정)
- [shadcn/ui](https://ui.shadcn.com/) (Base UI 기반 `base-nova` 스타일)
- [lucide-react](https://lucide.dev/)
- [next-themes](https://github.com/pacocoursey/next-themes) (다크모드/테마)
- ESLint + Prettier (`prettier-plugin-tailwindcss` 포함)
- 패키지 매니저: [pnpm](https://pnpm.io/)

## 시작하기

```bash
pnpm install
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 를 열어 확인합니다.

## 폴더 구조

```
src/
  app/                # 라우트, layout.tsx, globals.css
  components/
    ui/               # shadcn/ui 컴포넌트 (자동 생성, 직접 수정 가능)
    layout/           # 헤더 등 레이아웃 컴포넌트
    theme/            # ThemeProvider, ThemeToggle
  lib/
    utils.ts          # shadcn cn() 헬퍼
  hooks/              # 커스텀 훅
```

## shadcn/ui 컴포넌트 추가하기

기본으로 `button`, `input`, `label`, `card`, `dialog`, `dropdown-menu`, `sonner`(toast), `separator`, `avatar`, `badge`, `sheet`, `tabs` 컴포넌트가 설치되어 있습니다. 추가 컴포넌트가 필요하면 다음 명령어로 설치합니다.

```bash
pnpm dlx shadcn@latest add <component-name>
```

## 스크립트

| 명령어              | 설명                                  |
| ------------------- | ------------------------------------- |
| `pnpm dev`          | 개발 서버 실행 (Turbopack)            |
| `pnpm build`        | 프로덕션 빌드                         |
| `pnpm start`        | 프로덕션 서버 실행                    |
| `pnpm lint`         | ESLint 검사                           |
| `pnpm format`       | Prettier로 코드 포맷팅                |
| `pnpm format:check` | Prettier 포맷 검사 (수정 없이 확인만) |

## 다크모드

`next-themes`를 사용하여 라이트/다크/시스템 테마를 지원합니다. 헤더 우측의 토글 버튼으로 전환할 수 있으며, 새로운 페이지에서 테마 값을 사용하려면 `useTheme` 훅(`next-themes`)을 사용하세요.
