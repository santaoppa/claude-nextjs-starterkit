# CLAUDE.md

이 파일은 이 저장소에서 작업하는 Claude Code(claude.ai/code)를 위한 가이드입니다.

## 명령어

- `pnpm dev` — 개발 서버 실행 (Turbopack), http://localhost:3000
- `pnpm build` — 프로덕션 빌드
- `pnpm start` — 프로덕션 빌드 실행
- `pnpm lint` — ESLint 검사
- `pnpm format` / `pnpm format:check` — Prettier 포맷팅 (적용 / 검사만)

이 저장소에는 별도의 테스트 러너가 구성되어 있지 않습니다.

### shadcn/ui 컴포넌트 추가

```bash
pnpm dlx shadcn@latest add <component-name>
```

생성된 컴포넌트는 `src/components/ui/`에 위치하며, 직접 수정해도 되는 일반 프로젝트 코드로 취급합니다 (건드리면 안 되는 벤더/생성 코드가 아님).

## 아키텍처

Next.js 16 App Router 기반 프로젝트이며, UI 콘텐츠는 한국어로 작성되어 있고 pnpm으로 관리됩니다.

- `src/app/` — 라우트, `layout.tsx`, `globals.css`. `layout.tsx`는 모든 페이지를 `ThemeProvider`(next-themes, class 기반 다크모드, `defaultTheme="system"`)로 감싸고, 고정된 `Header` / `Footer`와 전역 `Toaster`(sonner)를 포함합니다.
- `src/components/ui/` — shadcn/ui 프리미티브 컴포넌트 (Base UI 기반 `base-nova` 스타일, `components.json` 참고). 자동 생성된 상용구가 아니라 일반 프로젝트 코드로 취급합니다.
- `src/components/layout/` — 페이지 레이아웃 요소 (`Header`, `Footer`). 두 컴포넌트 모두 페이지 내 앵커(`#home`, `#about`, `#docs`)로 구성된 로컬 `NAV_ITEMS` 배열에서 내비게이션 링크를 가져오므로, 내비게이션 섹션을 변경할 때는 두 파일을 함께 동기화해야 합니다.
- `src/components/theme/` — `ThemeProvider`(`next-themes`의 얇은 래퍼)와 `ThemeToggle`(`useTheme()`을 사용하는 드롭다운).
- `src/lib/utils.ts` — `cn()` 헬퍼 (`clsx` + `tailwind-merge`), 조건부 Tailwind 클래스를 조합하는 표준 방법입니다.
- `src/hooks/` — 커스텀 훅 (현재는 비어 있음, 공용 훅을 추가할 때 이곳에 배치).

### 스타일링

Tailwind CSS v4를 사용하며 **`tailwind.config.js`가 없습니다** — 모든 테마 토큰(색상, radius, 폰트)은 `src/app/globals.css`의 `@theme inline`, `:root`, `.dark` 안에 CSS 커스텀 프로퍼티로 직접 정의되어 있습니다. 색상은 `oklch()`를 사용합니다. 새로운 디자인 토큰은 JS 설정 파일이 아니라 이곳에 추가하세요.

### 경로 별칭 (Path aliases)

`@/*`는 `src/*`에 매핑됩니다 (`tsconfig.json`과 `components.json`의 `aliases` 블록 참고). 이 alias 설정은 `shadcn add` 실행 시 새 파일이 생성되는 위치(`@/components`, `@/components/ui`, `@/lib`, `@/hooks`)도 결정합니다.

### 컴포넌트 컨벤션

- 상태나 이벤트 핸들러, `useTheme` 등을 사용하는 클라이언트 컴포넌트는 명시적으로 `"use client"`를 선언합니다. `layout.tsx`와 페이지 단위 조합은 가능한 한 서버 컴포넌트로 유지합니다.
- Base UI 기반 컴포넌트(`Sheet`, `DropdownMenu` 등)는 `asChild` 대신 `render={<Element />}` prop을 사용해 트리거의 하위 엘리먼트를 교체합니다.
- Prettier는 `prettier-plugin-tailwindcss`로 구성되어 있어 `className`의 클래스 순서가 자동 정렬됩니다 — 클래스 순서를 수동으로 조정하지 마세요.
