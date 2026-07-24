"use client";

import { Bell, Rocket } from "lucide-react";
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

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-16">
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
    </main>
  );
}
