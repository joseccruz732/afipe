"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function StackSection() {
  return (
    <section
      aria-labelledby="stack-heading"
      className="w-full max-w-2xl space-y-6"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h2
          id="stack-heading"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Stack
        </h2>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            document.getElementById("stack-cards")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
        >
          Ir para detalhes
        </Button>
      </div>
      <Separator />
      <div
        id="stack-cards"
        className="grid gap-4 sm:grid-cols-2"
      >
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <CardTitle className="text-base">Frontend</CardTitle>
              <Badge>Next.js</Badge>
            </div>
            <CardDescription>
              UI com React, App Router e validação dos standards (Tailwind +
              shadcn/ui).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Frontend:</span>{" "}
              Next.js
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <CardTitle className="text-base">Backend</CardTitle>
              <Badge variant="secondary">NestJS</Badge>
            </div>
            <CardDescription>
              API separada; healthcheck e integrações em outros bolts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Backend:</span>{" "}
              NestJS
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
