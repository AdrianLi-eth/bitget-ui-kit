"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Modal } from "@/components/ui/modal";
import { Pagination } from "@/components/ui/pagination";
import { RadioGroup, RadioItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DemoBox } from "./section";

export function InteractiveDemos() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(3);
  const [sw, setSw] = useState(true);
  const [radio, setRadio] = useState("pro");
  const [slider, setSlider] = useState(40);

  return (
    <>
      <DemoBox>
        <div className="flex flex-wrap items-center gap-ds-4">
          <Button variant="secondary" onClick={() => setOpen(true)}>
            Open modal
          </Button>
          <Modal
            open={open}
            onClose={() => setOpen(false)}
            title="Invite teammate"
            footer={
              <>
                <Button variant="ghost" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setOpen(false)}>Send invite</Button>
              </>
            }
          >
            Enter an email address to send an invitation. Invited users receive a link to join your
            workspace with the role you assign.
          </Modal>
          <DropdownMenu
            trigger={<Button variant="secondary">Open menu ▾</Button>}
          >
            <DropdownMenuItem onSelect={() => undefined}>Duplicate</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => undefined}>Archive</DropdownMenuItem>
            <DropdownMenuItem destructive onSelect={() => undefined}>
              Delete
            </DropdownMenuItem>
          </DropdownMenu>
        </div>
      </DemoBox>

      <DemoBox>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="audit">Audit log</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            High-level metrics and recent activity for this project.
          </TabsContent>
          <TabsContent value="billing">
            Invoices, payment methods, and subscription tier.
          </TabsContent>
          <TabsContent value="audit">
            Immutable record of administrative actions.
          </TabsContent>
        </Tabs>
      </DemoBox>

      <DemoBox>
        <Pagination page={page} totalPages={8} onPageChange={setPage} />
      </DemoBox>

      <DemoBox className="flex flex-col gap-ds-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-ds-3">
          <span className="text-sm text-ink-secondary">Notifications</span>
          <Switch checked={sw} onCheckedChange={setSw} id="demo-switch" />
        </div>
        <div className="min-w-0 flex-1">
          <Slider
            min={0}
            max={100}
            value={slider}
            onChange={(e) => setSlider(Number(e.target.value))}
            aria-label="Volume"
          />
          <p className="mt-ds-1 text-xs text-ink-tertiary">{slider}%</p>
        </div>
      </DemoBox>

      <DemoBox>
        <RadioGroup value={radio} onValueChange={setRadio} label="Plan">
          <RadioItem value="free">Free — limited seats</RadioItem>
          <RadioItem value="pro">Pro — SSO &amp; audit</RadioItem>
          <RadioItem value="ent">Enterprise — dedicated support</RadioItem>
        </RadioGroup>
      </DemoBox>
    </>
  );
}
