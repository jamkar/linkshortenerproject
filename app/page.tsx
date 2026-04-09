import { auth } from "@clerk/nextjs/server";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link2, BarChart3, Zap, ShieldCheck, MousePointerClick, Globe } from "lucide-react";
import { getLinksForUser } from "@/data/links";

export default async function Home() {
  const { userId } = await auth();
  if (userId) {
    const links = await getLinksForUser(userId);

    return (
      <div className="flex flex-1 justify-center px-6 py-10 md:py-14">
        <div className="w-full max-w-4xl space-y-6">
          <div className="space-y-2">
            <Badge variant="secondary">Your links</Badge>
            <h1 className="text-3xl font-semibold tracking-tight">Your shortened links</h1>
            <p className="text-muted-foreground">
              Manage and review links you have already created.
            </p>
          </div>

          {links.length === 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>No links yet</CardTitle>
                <CardDescription>
                  You have not created any shortened links yet.
                </CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="space-y-3">
              {links.map((link) => (
                <Card key={link.id}>
                  <CardHeader className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">/{link.shortCode}</Badge>
                      <p className="text-sm text-muted-foreground">
                        {link.createdAt
                          ? new Intl.DateTimeFormat("en-US", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            }).format(link.createdAt)
                          : "Created recently"}
                      </p>
                    </div>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary underline-offset-4 hover:underline break-all"
                    >
                      {link.url}
                    </a>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center gap-6 px-6 py-24 md:py-36">
        <Badge variant="secondary" className="gap-1.5">
          <Zap className="size-3" />
          Fast, free link shortening
        </Badge>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Shorten links.{" "}
          <span className="text-muted-foreground">Track clicks.</span>{" "}
          Share smarter.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Turn long, messy URLs into clean, shareable links in seconds. Get
          real-time analytics and manage all your links in one place.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <SignUpButton mode="modal">
            <Button size="lg">Get started for free</Button>
          </SignUpButton>
          <SignInButton mode="modal">
            <Button size="lg" variant="outline">Sign in</Button>
          </SignInButton>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-24 max-w-5xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold tracking-tight">Everything you need</h2>
          <p className="mt-2 text-muted-foreground">Powerful features to manage and share your links.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted">
                <Link2 className="size-5" />
              </div>
              <CardTitle>Instant shortening</CardTitle>
              <CardDescription>
                Paste any URL and get a short link in milliseconds. No friction, no sign-up required to try.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted">
                <BarChart3 className="size-5" />
              </div>
              <CardTitle>Click analytics</CardTitle>
              <CardDescription>
                See how many times your link was clicked, when, and where. Make data-driven decisions.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted">
                <MousePointerClick className="size-5" />
              </div>
              <CardTitle>Custom aliases</CardTitle>
              <CardDescription>
                Choose a memorable slug for your links instead of a random string. Brand your URLs.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted">
                <ShieldCheck className="size-5" />
              </div>
              <CardTitle>Secure &amp; reliable</CardTitle>
              <CardDescription>
                All links are served over HTTPS. Built on a globally distributed infrastructure with high availability.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted">
                <Globe className="size-5" />
              </div>
              <CardTitle>Dashboard</CardTitle>
              <CardDescription>
                Manage all your links in one clean dashboard. Edit, delete, and monitor them without hassle.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted">
                <Zap className="size-5" />
              </div>
              <CardTitle>Lightning fast</CardTitle>
              <CardDescription>
                Redirects happen in under 100ms. Your audience never waits — even at scale.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-muted/30">
        <div className="flex flex-col items-center gap-6 px-6 py-24 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">Start shortening for free</h2>
          <p className="max-w-md text-muted-foreground">
            Create your account and get full access to link management and analytics — no credit card required.
          </p>
          <SignUpButton mode="modal">
            <Button size="lg">Create free account</Button>
          </SignUpButton>
        </div>
      </section>
    </div>
  );
}

