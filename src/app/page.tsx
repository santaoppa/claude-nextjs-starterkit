"use client";

import { Bell, BookOpen, Layers, Moon, Rocket, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const FEATURES = [
  {
    icon: Layers,
    title: "컴포넌트 기반 설계",
    description: "shadcn/ui 컴포넌트를 기반으로 재사용 가능한 UI를 빠르게 구성합니다.",
  },
  {
    icon: Moon,
    title: "다크 모드 지원",
    description: "시스템 테마를 감지하고 라이트/다크 모드를 손쉽게 전환할 수 있습니다.",
  },
  {
    icon: Sparkles,
    title: "타입 안정성",
    description: "TypeScript로 작성되어 있어 개발 단계에서 오류를 빠르게 발견할 수 있습니다.",
  },
];

const DOCS = [
  {
    title: "시작하기",
    description: "프로젝트를 클론하고 개발 서버를 실행하는 방법을 안내합니다.",
  },
  {
    title: "컴포넌트 사용법",
    description: "버튼, 카드, 다이얼로그 등 기본 제공 컴포넌트의 사용 예시를 확인하세요.",
  },
  {
    title: "테마 커스터마이징",
    description: "색상, 폰트, 라운드 값 등 디자인 토큰을 프로젝트에 맞게 조정하는 방법입니다.",
  },
  {
    title: "배포 가이드",
    description: "빌드 후 원하는 호스팅 환경에 배포하기 위한 체크리스트를 제공합니다.",
  },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <section
        id="home"
        className="flex scroll-mt-20 flex-col items-center justify-center gap-8 px-6 py-16"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <Badge variant="secondary">Next.js Starter Kit</Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            바로 시작하는 웹 개발 스타터 킷
          </h1>
          <p className="text-muted-foreground max-w-md">
            Next.js 16 · TypeScript · Tailwind CSS v4 · shadcn/ui · lucide-react
          </p>
        </div>

        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>컴포넌트 데모</CardTitle>
            <CardDescription>
              버튼과 다크모드 토글이 정상 동작하는지 확인해보세요.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button onClick={() => toast("설정이 완료되었습니다.")}>
              <Rocket />
              시작하기
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.success("알림 테스트 성공")}
            >
              <Bell />
              알림 테스트
            </Button>
          </CardContent>
        </Card>
      </section>

      <section
        id="about"
        className="bg-muted/30 flex scroll-mt-20 flex-col items-center gap-10 border-t px-6 py-16"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            소개
          </h2>
          <p className="text-muted-foreground max-w-lg">
            이 스타터 킷은 현대적인 웹 애플리케이션 개발에 필요한 기본 설정을
            미리 갖추고 있어, 아이디어 구현에만 집중할 수 있도록 도와줍니다.
          </p>
        </div>

        <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title}>
              <CardHeader className="gap-2">
                <feature.icon className="text-primary size-6" />
                <CardTitle className="text-base">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="docs"
        className="flex scroll-mt-20 flex-col items-center gap-10 border-t px-6 py-16"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <BookOpen className="text-primary size-8" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            문서
          </h2>
          <p className="text-muted-foreground max-w-lg">
            프로젝트를 시작하기 전에 아래 문서를 참고하세요.
          </p>
        </div>

        <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-2">
          {DOCS.map((doc) => (
            <Card key={doc.title}>
              <CardHeader>
                <CardTitle className="text-base">{doc.title}</CardTitle>
                <CardDescription>{doc.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 border-t px-6 py-20 text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          지금 바로 시작해보세요
        </h2>
        <p className="text-muted-foreground max-w-md">
          몇 분 만에 현대적인 웹 애플리케이션 개발을 시작할 수 있습니다.
        </p>
        <Button size="lg" onClick={() => toast("시작해봅시다!")}>
          <Rocket />
          시작하기
        </Button>
      </section>
    </main>
  );
}
