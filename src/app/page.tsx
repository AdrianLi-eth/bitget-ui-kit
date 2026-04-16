import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { InteractiveDemos } from "@/components/showcase/interactive-demos";
import { DemoBox, ShowcaseSection } from "@/components/showcase/section";
import {
  Accordion,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  EmptyState,
  FormField,
  Input,
  Label,
  Navbar,
  Progress,
  Select,
  Separator,
  Sidebar,
  Skeleton,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  Tooltip,
} from "@/components/ui";

const navLinks = [
  { href: "#overview", label: "Overview" },
  { href: "#foundation", label: "Foundation" },
  { href: "#actions", label: "Actions" },
  { href: "#forms", label: "Forms" },
  { href: "#data", label: "Data" },
  { href: "#patterns", label: "Patterns" },
  { href: "#feedback", label: "Feedback" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-ds-page">
      <Navbar
        logo={<span className="text-ink">Bitget UI Kit</span>}
        links={navLinks}
        trailing={<ThemeToggle />}
      />
      <div className="mx-auto flex max-w-6xl gap-ds-8 px-ds-6 pb-ds-24 pt-ds-10">
        <Sidebar
          className="sticky top-20 hidden h-[calc(100vh-5rem)] lg:flex"
          items={[
            { href: "#overview", label: "Introduction", active: true },
            { href: "#foundation", label: "Typography & color" },
            { href: "#actions", label: "Buttons & links" },
            { href: "#forms", label: "Form controls" },
            { href: "#data", label: "Data display" },
            { href: "#patterns", label: "Navigation & layout" },
            { href: "#feedback", label: "Feedback" },
          ]}
        />
        <main className="min-w-0 flex-1">
          <ShowcaseSection
            id="overview"
            title="Introduction"
            description="This gallery documents a minimal SaaS-oriented UI kit for React and Next.js. Colors, spacing, and radii are driven by CSS variables generated from bitget-design-system.tokens.json (Mode 1 layout + Alias light/dark semantic colors). Use the theme control in the header to preview dark mode."
          >
            <div className="rounded-ds-lg border border-dashed border-line bg-ds-subtle/30 p-ds-6 text-sm text-ink-secondary">
              <p>
                Tokens resolve to <code className="rounded bg-ds-page px-ds-1 font-mono text-xs text-ink">--ds-*</code>{" "}
                variables on <code className="rounded bg-ds-page px-ds-1 font-mono text-xs text-ink">:root</code> and{" "}
                <code className="rounded bg-ds-page px-ds-1 font-mono text-xs text-ink">[data-theme=&quot;dark&quot;]</code>
                . Tailwind maps them to semantic utilities such as{" "}
                <code className="rounded bg-ds-page px-ds-1 font-mono text-xs text-ink">bg-ds-page</code>,{" "}
                <code className="rounded bg-ds-page px-ds-1 font-mono text-xs text-ink">text-ink</code>, and{" "}
                <code className="rounded bg-ds-page px-ds-1 font-mono text-xs text-ink">rounded-ds-md</code>.
              </p>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            id="foundation"
            title="Typography & spacing"
            description="Headings and body copy use the Geist font stack. Vertical rhythm follows spacing tokens (e.g. padding with p-ds-4). Keep hierarchy shallow for dense SaaS surfaces."
          >
            <DemoBox className="space-y-ds-4">
              <h1 className="text-3xl font-semibold tracking-tight text-ink">
                Display heading
              </h1>
              <h2 className="text-xl font-semibold text-ink">Section title</h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Body text for forms, settings, and tables. Secondary copy explains field behavior or
                lists metadata.{" "}
                <Tooltip label="Native title tooltip">Hover this phrase</Tooltip> for lightweight
                help without popovers.
              </p>
              <p className="font-mono text-xs text-ink-tertiary">Mono — API keys, JSON, logs</p>
            </DemoBox>
            <DemoBox>
              <p className="mb-ds-3 text-xs font-medium uppercase tracking-wide text-ink-tertiary">
                Spacing scale (token-backed)
              </p>
              <div className="flex flex-wrap items-end gap-ds-3">
                {(
                  [
                    ["1x", "var(--ds-layout-spacing-1x)"],
                    ["2x", "var(--ds-layout-spacing-2x)"],
                    ["3x", "var(--ds-layout-spacing-3x)"],
                    ["4x", "var(--ds-layout-spacing-4x)"],
                    ["6x", "var(--ds-layout-spacing-6x)"],
                    ["8x", "var(--ds-layout-spacing-8x)"],
                  ] as const
                ).map(([label, w]) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-ds-1 text-xs text-ink-secondary"
                  >
                    <div
                      className="rounded-ds-sm bg-brand/80"
                      style={{ width: w, height: 24 }}
                    />
                    {label}
                  </div>
                ))}
              </div>
            </DemoBox>
          </ShowcaseSection>

          <ShowcaseSection
            id="foundation-colors"
            title="Semantic color"
            description="Swatches below reference alias tokens (brand buy/sell, success, warning). Use functional colors for status—not raw palette ramps—in product UI."
          >
            <DemoBox>
              <div className="grid gap-ds-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Brand", className: "bg-brand" },
                  { label: "Success", className: "bg-success" },
                  { label: "Warning", className: "bg-warning" },
                  { label: "Danger", className: "bg-danger" },
                ].map((c) => (
                  <div
                    key={c.label}
                    className={`flex h-16 items-end rounded-ds-md px-ds-3 py-ds-2 text-xs font-medium text-ink-inverse ${c.className}`}
                  >
                    {c.label}
                  </div>
                ))}
              </div>
            </DemoBox>
          </ShowcaseSection>

          <ShowcaseSection
            id="actions"
            title="Buttons"
            description="Primary actions use the brand trade-buy palette. Secondary and ghost buttons suit toolbars and dense tables. Destructive actions map to sell / danger tokens."
          >
            <DemoBox className="flex flex-wrap gap-ds-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Destructive</Button>
              <Button variant="link">Link style</Button>
            </DemoBox>
            <DemoBox className="flex flex-wrap items-center gap-ds-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button disabled>Disabled</Button>
            </DemoBox>
          </ShowcaseSection>

          <ShowcaseSection
            id="forms"
            title="Form controls"
            description="Inputs use background-input and borders-strong tokens. Pair fields with Label or FormField for accessible descriptions and error text."
          >
            <DemoBox className="grid gap-ds-6 md:grid-cols-2">
              <FormField id="email" label="Work email" description="We never show this on your profile.">
                <Input id="email" type="email" placeholder="you@company.com" autoComplete="email" />
              </FormField>
              <FormField id="role" label="Role" error="Select a role to continue.">
                <Select id="role" defaultValue="" aria-invalid>
                  <option value="" disabled>
                    Choose…
                  </option>
                  <option value="admin">Admin</option>
                  <option value="member">Member</option>
                </Select>
              </FormField>
            </DemoBox>
            <DemoBox>
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" className="mt-ds-2" placeholder="Optional context…" />
            </DemoBox>
            <DemoBox className="flex flex-wrap gap-ds-6">
              <label className="flex cursor-pointer items-center gap-ds-2 text-sm text-ink">
                <Checkbox defaultChecked />
                Email me weekly digest
              </label>
            </DemoBox>
          </ShowcaseSection>

          <ShowcaseSection
            id="data"
            title="Data display"
            description="Badges communicate lightweight status. Avatars support initials fallback. Tables are border-contained with a subtle header wash. Stat cards summarize KPIs on dashboards."
          >
            <DemoBox className="flex flex-wrap gap-ds-2">
              <Badge>Default</Badge>
              <Badge variant="brand">Brand</Badge>
              <Badge variant="success">Synced</Badge>
              <Badge variant="warning">Review</Badge>
              <Badge variant="danger">Blocked</Badge>
              <Badge variant="outline">Outline</Badge>
            </DemoBox>
            <DemoBox className="flex flex-wrap items-center gap-ds-4">
              <Avatar fallback="Ada Lovelace" alt="" />
              <Avatar size="lg" fallback="BG" alt="" />
              <AvatarGroup>
                <Avatar fallback="A" alt="" />
                <Avatar fallback="B" alt="" />
                <Avatar fallback="C" alt="" />
              </AvatarGroup>
            </DemoBox>
            <StatCard
              title="Monthly recurring revenue"
              value="$128,400"
              hint="+4.2% vs last month"
              action={<Badge variant="success">Live</Badge>}
            />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead className="text-right">MRR</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Acme Co.</TableCell>
                  <TableCell>
                    <Badge variant="brand">Pro</Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">$2,400</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Northwind</TableCell>
                  <TableCell>
                    <Badge variant="outline">Free</Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">$0</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <DemoBox>
              <div className="space-y-ds-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-24 w-full" />
              </div>
            </DemoBox>
          </ShowcaseSection>

          <ShowcaseSection
            id="patterns"
            title="Navigation & overlays"
            description="Breadcrumbs show hierarchy. Tabs organize settings without route changes. Dropdowns and modals cover overflow actions and focused tasks. Interactive examples below are client-side."
          >
            <Breadcrumb
              items={[
                { label: "Workspace", href: "#" },
                { label: "Settings", href: "#" },
                { label: "Billing" },
              ]}
            />
            <Separator className="my-ds-4" />
            <InteractiveDemos />
          </ShowcaseSection>

          <ShowcaseSection
            id="feedback"
            title="Feedback & progress"
            description="Alerts surface inline validation and system messages. Progress indicates deterministic tasks. Empty states guide users when lists are blank."
          >
            <Alert title="Workspace verified" variant="success">
              DNS records propagated successfully.
            </Alert>
            <Alert title="Usage alert" variant="warning">
              You are approaching your included seat limit.{" "}
              <strong>Upgrade</strong> to avoid read-only mode.
            </Alert>
            <Alert title="Could not save" variant="error">
              Retry in a few minutes or contact support with request ID <code className="font-mono">req_8fa2</code>.
            </Alert>
            <Alert title="New feature" variant="info">
              Export audit logs to your SIEM from the Security tab.
            </Alert>
            <DemoBox>
              <p className="mb-ds-2 text-sm text-ink-secondary">Provisioning resources…</p>
              <Progress value={72} />
            </DemoBox>
            <Accordion
              items={[
                {
                  id: "1",
                  title: "What counts toward API rate limits?",
                  content: "Only successful authenticated requests; health checks are excluded.",
                },
                {
                  id: "2",
                  title: "How do I rotate keys?",
                  content: "Generate a new key, update clients, then revoke the old key from Settings → API.",
                },
              ]}
            />
            <EmptyState
              icon={<span className="text-lg">📭</span>}
              title="No invoices yet"
              description="When you bill customers through the platform, they will appear here."
              action={<Button size="sm">Create invoice</Button>}
            />
          </ShowcaseSection>

          <ShowcaseSection
            id="cards"
            title="Cards"
            description="Cards group related settings or preview content. Use CardFooter for primary/secondary actions to match modal patterns."
          >
            <Card className="max-w-md">
              <CardHeader>
                <CardTitle>API usage</CardTitle>
                <CardDescription>Last 30 days, all environments.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-ink-secondary">
                  Current period: <strong className="text-ink">842k</strong> requests.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" size="sm">
                  View logs
                </Button>
                <Button size="sm">Adjust limit</Button>
              </CardFooter>
            </Card>
          </ShowcaseSection>
        </main>
      </div>
    </div>
  );
}
