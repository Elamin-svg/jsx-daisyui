// AUTO-GENERATED — do not edit by hand.
// Run: node scripts/build-demos.mjs
// SERVER-ONLY — do not import this file from any client component.

export const sources: Record<string, string> = {
  "accordion-arrow": `import { Accordion } from "@/components/ui/accordion";

export function AccordionArrow() {
  return (
    <Accordion className="w-80">
      <Accordion.Item icon="arrow" defaultOpen>
        <Accordion.Trigger>Click to open</Accordion.Trigger>
        <Accordion.Content>This accordion uses the arrow icon variant.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item icon="arrow">
        <Accordion.Trigger>Another item</Accordion.Trigger>
        <Accordion.Content>Arrow collapses show a chevron that rotates on open.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
`,
  "accordion-default": `import { Accordion } from "@/components/ui/accordion";

export function AccordionDefault() {
  return (
    <Accordion className="w-80">
      <Accordion.Item defaultOpen>
        <Accordion.Trigger>What is daisyUI?</Accordion.Trigger>
        <Accordion.Content>
          daisyUI is a component library for Tailwind CSS that adds class names for building UI components.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item>
        <Accordion.Trigger>How do I install it?</Accordion.Trigger>
        <Accordion.Content>
          Install via npm: <code>npm install daisyui</code> and add it to your Tailwind config.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item>
        <Accordion.Trigger>Is it free?</Accordion.Trigger>
        <Accordion.Content>
          Yes, daisyUI is free and open-source under the MIT license.
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
`,
  "accordion-joined": `import { Accordion } from "@/components/ui/accordion";

export function AccordionJoined() {
  return (
    <Accordion joined className="w-80">
      <Accordion.Item icon="arrow" joined defaultOpen>
        <Accordion.Trigger>First section</Accordion.Trigger>
        <Accordion.Content>Content for the first section of the joined accordion.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item icon="arrow" joined>
        <Accordion.Trigger>Second section</Accordion.Trigger>
        <Accordion.Content>Content for the second section.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item icon="arrow" joined>
        <Accordion.Trigger>Third section</Accordion.Trigger>
        <Accordion.Content>Content for the third section.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
`,
  "accordion-plus": `import { Accordion } from "@/components/ui/accordion";

export function AccordionPlus() {
  return (
    <Accordion className="w-80">
      <Accordion.Item icon="plus" defaultOpen>
        <Accordion.Trigger>Click to expand</Accordion.Trigger>
        <Accordion.Content>This accordion uses the plus/minus icon variant.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item icon="plus">
        <Accordion.Trigger>Another item</Accordion.Trigger>
        <Accordion.Content>The plus icon changes to a minus when open.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
`,
  "avatar-default": `import { Avatar } from "@/components/ui/avatar";

export function AvatarDefault() {
  return (
    <Avatar
      src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
      alt="User avatar"
    />
  );
}
`,
  "avatar-group": `import { Avatar } from "@/components/ui/avatar";

export function AvatarGroup() {
  return (
    <Avatar.Group>
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" size="sm" ring />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" size="sm" ring />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" size="sm" ring />
      <Avatar.Counter count={5} size="sm" />
    </Avatar.Group>
  );
}
`,
  "avatar-placeholder": `import { Avatar } from "@/components/ui/avatar";

export function AvatarPlaceholder() {
  return (
    <div className="flex gap-3">
      <Avatar placeholder size="md">
        <Avatar.Placeholder>JD</Avatar.Placeholder>
      </Avatar>
      <Avatar placeholder size="md">
        <Avatar.Placeholder className="text-xl">AB</Avatar.Placeholder>
      </Avatar>
      <Avatar placeholder size="md" status="online">
        <Avatar.Placeholder>XY</Avatar.Placeholder>
      </Avatar>
    </div>
  );
}
`,
  "avatar-shapes": `import { Avatar } from "@/components/ui/avatar";

export function AvatarShapes() {
  return (
    <div className="flex flex-wrap gap-4">
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" shape="circle" />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" shape="rounded" />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" shape="square" />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" shape="squircle" />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" shape="hexagon" />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" shape="heart" />
    </div>
  );
}
`,
  "avatar-sizes": `import { Avatar } from "@/components/ui/avatar";

export function AvatarSizes() {
  return (
    <div className="flex items-end gap-3">
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" size="xs" />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" size="sm" />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" size="md" />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" size="lg" />
      <Avatar src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" size="xl" />
    </div>
  );
}
`,
  "avatar-status": `import { Avatar } from "@/components/ui/avatar";

export function AvatarStatus() {
  return (
    <div className="flex gap-4">
      <Avatar
        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
        status="online"
      />
      <Avatar
        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
        status="offline"
      />
    </div>
  );
}
`,
  "badge-colors": `import Badge from "@/components/ui/badge";

export function BadgeColors() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge color="neutral">Neutral</Badge>
      <Badge color="primary">Primary</Badge>
      <Badge color="secondary">Secondary</Badge>
      <Badge color="accent">Accent</Badge>
      <Badge color="info">Info</Badge>
      <Badge color="success">Success</Badge>
      <Badge color="warning">Warning</Badge>
      <Badge color="error">Error</Badge>
      <Badge color="ghost">Ghost</Badge>
    </div>
  );
}
`,
  "badge-default": `import Badge from "@/components/ui/badge";

export function BadgeDefault() {
  return <Badge>Badge</Badge>;
}
`,
  "badge-in-text": `import Badge from "@/components/ui/badge";

export function BadgeInText() {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-bold">
        Inbox <Badge color="primary" size="sm">4</Badge>
      </h2>
      <p className="text-base-content/70">
        New features <Badge color="success" size="xs">Live</Badge> are now available.
      </p>
    </div>
  );
}
`,
  "badge-sizes": `import Badge from "@/components/ui/badge";

export function BadgeSizes() {
  return (
    <div className="flex items-center gap-2">
      <Badge color="primary" size="xs">XSmall</Badge>
      <Badge color="primary" size="sm">Small</Badge>
      <Badge color="primary" size="md">Medium</Badge>
      <Badge color="primary" size="lg">Large</Badge>
      <Badge color="primary" size="xl">XLarge</Badge>
    </div>
  );
}
`,
  "badge-variants": `import Badge from "@/components/ui/badge";

export function BadgeVariants() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Badge color="primary" variant="outline">Outline</Badge>
        <Badge color="secondary" variant="outline">Outline</Badge>
        <Badge color="accent" variant="outline">Outline</Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge color="primary" variant="soft">Soft</Badge>
        <Badge color="secondary" variant="soft">Soft</Badge>
        <Badge color="accent" variant="soft">Soft</Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge color="primary" variant="dash">Dash</Badge>
        <Badge color="secondary" variant="dash">Dash</Badge>
        <Badge color="accent" variant="dash">Dash</Badge>
      </div>
    </div>
  );
}
`,
  "calendar-default": `"use client";
import  Calendar  from "@/components/ui/calendar";
import { useState } from "react";


export function CalendarDefault() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return <Calendar mode="single" selected={date} onSelect={setDate} />;
}
`,
  "card-centered": `import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";

export function CardCentered() {
  return (
    <Card className="w-64 bg-primary text-primary-content">
      <Card.Body centered>
        <Card.Title>Congratulations!</Card.Title>
        <p>You have been selected for a special offer.</p>
        <Card.Actions>
          <Button>Claim now</Button>
        </Card.Actions>
      </Card.Body>
    </Card>
  );
}
`,
  "card-default": `import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";

export function CardDefault() {
  return (
    <Card className="w-72">
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <p>A simple card with a title, body text, and action button.</p>
        <Card.Actions>
          <Button color="primary" size="sm">Buy Now</Button>
        </Card.Actions>
      </Card.Body>
    </Card>
  );
}
`,
  "card-image": `import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";

export function CardImage() {
  return (
    <Card className="w-72">
      <Card.Figure src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="Shoes" />
      <Card.Body>
        <Card.Title>Classic Sneakers</Card.Title>
        <p>If a dog chews shoes whose shoes does he choose?</p>
        <Card.Actions>
          <Button color="primary">Buy Now</Button>
        </Card.Actions>
      </Card.Body>
    </Card>
  );
}
`,
  "card-side": `import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";

export function CardSide() {
  return (
    <Card side className="max-w-sm">
      <Card.Figure src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="Shoes" className="w-32 h-full" />
      <Card.Body>
        <Card.Title>New Arrivals</Card.Title>
        <p>Click the button to listen on Spotiwhy app.</p>
        <Card.Actions>
          <Button color="primary" size="sm">Listen</Button>
        </Card.Actions>
      </Card.Body>
    </Card>
  );
}
`,
  "card-variants": `import { Card } from "@/components/ui/card";

export function CardVariants() {
  return (
    <div className="flex flex-wrap gap-4">
      <Card variant="shadow" className="w-48">
        <Card.Body><Card.Title>Shadow</Card.Title><p>Default shadow card.</p></Card.Body>
      </Card>
      <Card variant="border" className="w-48">
        <Card.Body><Card.Title>Border</Card.Title><p>Bordered card variant.</p></Card.Body>
      </Card>
      <Card variant="dash" className="w-48">
        <Card.Body><Card.Title>Dash</Card.Title><p>Dashed border card.</p></Card.Body>
      </Card>
    </div>
  );
}
`,
  "carousel-default": `import { Carousel } from "@/components/ui/carousel";

export function CarouselDefault() {
  return (
    <Carousel className="rounded-box w-64">
      <Carousel.Item id="item1" full>
        <img src="https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp" className="w-full" alt="Slide 1" />
      </Carousel.Item>
      <Carousel.Item id="item2" full>
        <img src="https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp" className="w-full" alt="Slide 2" />
      </Carousel.Item>
      <Carousel.Item id="item3" full>
        <img src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp" className="w-full" alt="Slide 3" />
      </Carousel.Item>
    </Carousel>
  );
}
`,
  "carousel-indicators": `import { Carousel } from "@/components/ui/carousel";

export function CarouselIndicators() {
  return (
    <div className="flex flex-col gap-2">
      <Carousel className="rounded-box w-64" snap="center">
        <Carousel.Item id="slide1" full>
          <img src="https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp" className="w-full" alt="Slide 1" />
        </Carousel.Item>
        <Carousel.Item id="slide2" full>
          <img src="https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp" className="w-full" alt="Slide 2" />
        </Carousel.Item>
        <Carousel.Item id="slide3" full>
          <img src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp" className="w-full" alt="Slide 3" />
        </Carousel.Item>
      </Carousel>
      <Carousel.Indicators count={3} prefix="slide" />
    </div>
  );
}
`,
  "carousel-multi": `import { Carousel } from "@/components/ui/carousel";

export function CarouselMulti() {
  return (
    <Carousel className="rounded-box w-64 gap-2">
      {["photo-1559703248-dcaaec9fab78", "photo-1565098772267-60af42b81ef2", "photo-1572635148818-ef6fd45eb394", "photo-1559703248-dcaaec9fab78"].map((p, i) => (
        <Carousel.Item key={i} className="w-1/2">
          <img src={\`https://img.daisyui.com/images/stock/\${p}.webp\`} className="w-full rounded-box" alt={\`Slide \${i + 1}\`} />
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
`,
  "chat-colors": `import { Chat } from "@/components/ui/chat";

export function ChatColors() {
  return (
    <div className="w-80 flex flex-col gap-1">
      <Chat placement="start"><Chat.Bubble color="primary">Primary bubble</Chat.Bubble></Chat>
      <Chat placement="end"><Chat.Bubble color="secondary">Secondary bubble</Chat.Bubble></Chat>
      <Chat placement="start"><Chat.Bubble color="accent">Accent bubble</Chat.Bubble></Chat>
      <Chat placement="end"><Chat.Bubble color="info">Info bubble</Chat.Bubble></Chat>
      <Chat placement="start"><Chat.Bubble color="success">Success bubble</Chat.Bubble></Chat>
      <Chat placement="end"><Chat.Bubble color="warning">Warning bubble</Chat.Bubble></Chat>
      <Chat placement="start"><Chat.Bubble color="error">Error bubble</Chat.Bubble></Chat>
    </div>
  );
}
`,
  "chat-default": `import { Chat } from "@/components/ui/chat";

export function ChatDefault() {
  return (
    <div className="w-80">
      <Chat placement="start">
        <Chat.Header name="Obi-Wan Kenobi" time="12:45" />
        <Chat.Bubble>You were the Chosen One!</Chat.Bubble>
        <Chat.Footer>Delivered</Chat.Footer>
      </Chat>
      <Chat placement="end">
        <Chat.Header name="Anakin" time="12:46" />
        <Chat.Bubble color="primary">I hate you!</Chat.Bubble>
        <Chat.Footer>Seen</Chat.Footer>
      </Chat>
    </div>
  );
}
`,
  "chat-with-avatar": `import { Chat } from "@/components/ui/chat";

export function ChatWithAvatar() {
  return (
    <div className="w-80">
      <Chat placement="start">
        <Chat.Image src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" alt="User" />
        <Chat.Header name="Alice" time="2:30 PM" />
        <Chat.Bubble>Hey! How are you doing?</Chat.Bubble>
        <Chat.Footer>Seen at 2:31 PM</Chat.Footer>
      </Chat>
      <Chat placement="end">
        <Chat.Header name="Bob" time="2:31 PM" />
        <Chat.Bubble color="primary">I'm doing great, thanks for asking!</Chat.Bubble>
        <Chat.Footer>Delivered</Chat.Footer>
      </Chat>
    </div>
  );
}
`,
  "collapse-arrow": `import { Collapse } from "@/components/ui/collapse";

export function CollapseArrow() {
  return (
    <Collapse icon="arrow" className="w-80">
      <Collapse.Title>Arrow collapse</Collapse.Title>
      <Collapse.Content>The chevron rotates when expanded.</Collapse.Content>
    </Collapse>
  );
}
`,
  "collapse-checkbox": `import { Collapse } from "@/components/ui/collapse";

export function CollapseCheckbox() {
  return (
    <Collapse icon="arrow" method="checkbox" className="w-80">
      <Collapse.Title>Checkbox collapse</Collapse.Title>
      <Collapse.Content>
        Uses a hidden checkbox for state — stays open even when you click away.
      </Collapse.Content>
    </Collapse>
  );
}
`,
  "collapse-default": `import { Collapse } from "@/components/ui/collapse";

export function CollapseDefault() {
  return (
    <Collapse className="w-80">
      <Collapse.Title>Click to open/close</Collapse.Title>
      <Collapse.Content>
        This collapse uses the focus method — click outside to close it.
      </Collapse.Content>
    </Collapse>
  );
}
`,
  "collapse-details": `import { Collapse } from "@/components/ui/collapse";

export function CollapseDetails() {
  return (
    <Collapse icon="arrow" method="details" className="w-80">
      <Collapse.Summary>Details/summary collapse</Collapse.Summary>
      <Collapse.Content>
        Renders as a native &lt;details&gt; element — works without JavaScript.
      </Collapse.Content>
    </Collapse>
  );
}
`,
  "collapse-plus": `import { Collapse } from "@/components/ui/collapse";

export function CollapsePlus() {
  return (
    <Collapse icon="plus" className="w-80">
      <Collapse.Title>Plus/minus collapse</Collapse.Title>
      <Collapse.Content>The icon changes between + and − on toggle.</Collapse.Content>
    </Collapse>
  );
}
`,
  "countdown-clock": `"use client";

import { Countdown, useCountdownTimer } from "@/components/ui/countdown";

export function CountdownClock() {
  const { hours, minutes, seconds } = useCountdownTimer(1 * 3600 + 30 * 60);
  return <Countdown.Clock hours={hours} minutes={minutes} seconds={seconds} colons size="text-4xl" />;
}
`,
  "countdown-ecommerce": `"use client";

import { Countdown, useCountdownTimer } from "@/components/ui/countdown";
import Button from "@/components/ui/button";

export function CountdownEcommerce() {
  const { hours, minutes, seconds } = useCountdownTimer(2 * 3600);
  return (
    <div className="card bg-base-100 shadow-md w-72 border border-base-200">
      <div className="relative">
        <div className="bg-base-200 h-40 rounded-t-box flex items-center justify-center text-4xl">
          👟
        </div>
        <span className="badge badge-error absolute top-3 left-3 font-semibold">−40%</span>
      </div>
      <div className="card-body gap-2 p-4">
        <h2 className="card-title text-base">Air Max Sneaker</h2>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold">€59.99</span>
          <span className="text-sm line-through text-base-content/40">€99.99</span>
        </div>
        <div className="bg-error/10 rounded-box px-3 py-2 flex items-center justify-between mt-1">
          <span className="text-xs text-error font-medium">Deal ends in</span>
          <Countdown className="font-mono text-error text-lg font-semibold">
            <Countdown.Value value={hours} digits={2} />h&nbsp;
            <Countdown.Value value={minutes} digits={2} />m&nbsp;
            <Countdown.Value value={seconds} digits={2} />s
          </Countdown>
        </div>
        <Button color="error" size="sm" className="mt-1 w-full">Add to cart</Button>
      </div>
    </div>
  );
}
`,
  "countdown-simple": `"use client";

import { Countdown, useCountdown } from "@/components/ui/countdown";

export function CountdownSimple() {
  const seconds = useCountdown(59);
  return (
    <Countdown className="font-mono text-6xl">
      <Countdown.Value value={seconds} />
    </Countdown>
  );
}
`,
  "countdown-timer-boxed": `"use client";

import { Countdown, useCountdownTimer } from "@/components/ui/countdown";

export function CountdownTimerBoxed() {
  const { days, hours, minutes, seconds } = useCountdownTimer(3 * 86400 + 12 * 3600 + 45 * 60);
  return <Countdown.Timer days={days} hours={hours} minutes={minutes} seconds={seconds} boxed size="text-5xl" />;
}
`,
  "countdown-timer": `"use client";

import { Countdown, useCountdownTimer } from "@/components/ui/countdown";

export function CountdownTimer() {
  const { days, hours, minutes, seconds } = useCountdownTimer(3 * 86400 + 12 * 3600 + 45 * 60);
  return <Countdown.Timer days={days} hours={hours} minutes={minutes} seconds={seconds} size="text-5xl" />;
}
`,
  "diff-default": `import { Diff } from "@/components/ui/diff";

export function DiffDefault() {
  return (
    <Diff className="w-full max-w-sm">
      <Diff.Item1>
        <img alt="Before" src="https://img.daisyui.com/images/stock/photo-1560717789-0ac7c58ac90a.webp" />
      </Diff.Item1>
      <Diff.Item2>
        <img alt="After" src="https://img.daisyui.com/images/stock/photo-1560717789-0ac7c58ac90a-bw.webp" />
      </Diff.Item2>
      <Diff.Resizer />
    </Diff>
  );
}
`,
  "diff-text": `import { Diff } from "@/components/ui/diff";

export function DiffText() {
  return (
    <Diff aspect="1/1" className="w-64">
      <Diff.Item1 className="bg-base-200 text-base-content grid place-content-center text-3xl font-black">
        daisyUI
      </Diff.Item1>
      <Diff.Item2 className="bg-primary text-primary-content grid place-content-center text-3xl font-black">
        daisyUI
      </Diff.Item2>
      <Diff.Resizer />
    </Diff>
  );
}
`,
  "kbd-combinations": `import Kbd from "@/components/ui/kbd";

export function KbdCombinations() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-1">
        <Kbd>Ctrl</Kbd> + <Kbd>C</Kbd>
      </div>
      <div className="flex items-center gap-1">
        <Kbd>⌘</Kbd> + <Kbd>K</Kbd>
      </div>
      <div className="flex items-center gap-1">
        <Kbd>Alt</Kbd> + <Kbd>F4</Kbd>
      </div>
    </div>
  );
}
`,
  "kbd-default": `import Kbd from "@/components/ui/kbd";

export function KbdDefault() {
  return <Kbd>K</Kbd>;
}
`,
  "kbd-in-text": `import Kbd from "@/components/ui/kbd";

export function KbdInText() {
  return (
    <p className="text-base-content">
      Press <Kbd size="sm">Ctrl</Kbd> + <Kbd size="sm">S</Kbd> to save, or{" "}
      <Kbd size="sm">⌘</Kbd> + <Kbd size="sm">Z</Kbd> to undo.
    </p>
  );
}
`,
  "kbd-sizes": `import Kbd from "@/components/ui/kbd";

export function KbdSizes() {
  return (
    <div className="flex items-center gap-2">
      <Kbd size="xs">Ctrl</Kbd>
      <Kbd size="sm">Ctrl</Kbd>
      <Kbd size="md">Ctrl</Kbd>
      <Kbd size="lg">Ctrl</Kbd>
      <Kbd size="xl">Ctrl</Kbd>
    </div>
  );
}
`,
  "list-default": `import { List } from "@/components/ui/list";

export function ListDefault() {
  return (
    <List className="w-72">
      <List.Row>
        <List.ColGrow>
          <p className="font-semibold">Inbox</p>
          <p className="text-xs text-base-content/60">3 new messages</p>
        </List.ColGrow>
        <span className="badge badge-primary badge-sm">3</span>
      </List.Row>
      <List.Row>
        <List.ColGrow>
          <p className="font-semibold">Drafts</p>
          <p className="text-xs text-base-content/60">1 unsaved draft</p>
        </List.ColGrow>
        <span className="badge badge-ghost badge-sm">1</span>
      </List.Row>
      <List.Row>
        <List.ColGrow>
          <p className="font-semibold">Sent</p>
          <p className="text-xs text-base-content/60">12 messages</p>
        </List.ColGrow>
      </List.Row>
    </List>
  );
}
`,
  "list-labeled": `import { List } from "@/components/ui/list";

export function ListLabeled() {
  return (
    <List className="w-72">
      <List.Label>Recent</List.Label>
      <List.Row>
        <List.ColGrow>
          <p className="font-semibold">Project Alpha</p>
          <p className="text-xs text-base-content/60">Updated 2 minutes ago</p>
        </List.ColGrow>
      </List.Row>
      <List.Row>
        <List.ColGrow>
          <p className="font-semibold">Project Beta</p>
          <p className="text-xs text-base-content/60">Updated 1 hour ago</p>
        </List.ColGrow>
      </List.Row>
      <List.Label>Older</List.Label>
      <List.Row>
        <List.ColGrow>
          <p className="font-semibold">Project Gamma</p>
          <p className="text-xs text-base-content/60">Updated 3 days ago</p>
        </List.ColGrow>
      </List.Row>
    </List>
  );
}
`,
  "list-with-avatar": `import { List } from "@/components/ui/list";
import Button from "@/components/ui/button";

export function ListWithAvatar() {
  const users = [
    { name: "Alice Johnson", role: "Admin", initials: "AJ" },
    { name: "Bob Martinez", role: "Editor", initials: "BM" },
    { name: "Carol White", role: "Viewer", initials: "CW" },
  ];

  return (
    <List className="w-72">
      {users.map((u) => (
        <List.Row key={u.name}>
          <div className="avatar avatar-placeholder">
            <div className="bg-neutral text-neutral-content rounded-full w-10">
              <span className="text-xs">{u.initials}</span>
            </div>
          </div>
          <List.ColGrow>
            <p className="font-semibold">{u.name}</p>
            <p className="text-xs text-base-content/60">{u.role}</p>
          </List.ColGrow>
          <Button variant="ghost" size="xs">···</Button>
        </List.Row>
      ))}
    </List>
  );
}
`,
  "mask-all-shapes": `import  Mask, {type MaskShape } from "@/components/ui/mask";

const SHAPES: { shape: MaskShape; label: string }[] = [
  { shape: "squircle",    label: "Squircle"    },
  { shape: "heart",       label: "Heart"       },
  { shape: "hexagon",     label: "Hexagon"     },
  { shape: "hexagon-2",   label: "Hexagon 2"   },
  { shape: "decagon",     label: "Decagon"     },
  { shape: "pentagon",    label: "Pentagon"    },
  { shape: "diamond",     label: "Diamond"     },
  { shape: "square",      label: "Square"      },
  { shape: "circle",      label: "Circle"      },
  { shape: "star",        label: "Star"        },
  { shape: "star-2",      label: "Star 2"      },
  { shape: "triangle",    label: "Triangle ↑"  },
  { shape: "triangle-2",  label: "Triangle ↓"  },
  { shape: "triangle-3",  label: "Triangle ←"  },
  { shape: "triangle-4",  label: "Triangle →"  },
];

export function MaskAllShapes() {
  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {SHAPES.map(({ shape, label }) => (
        <div key={shape} className="flex flex-col items-center gap-2">
          <Mask
            shape={shape}
            src="https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp"
            alt={label}
            className="w-16 h-16"
          />
          <span className="text-xs text-base-content/50">{label}</span>
        </div>
      ))}
    </div>
  );
}
`,
  "mask-avatar-stack": `import Mask from "@/components/ui/mask";

const AVATARS = [
  "https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp",
  "https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp",
  "https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp",
  "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp",
];

export function MaskAvatarStack() {
  return (
    <div className="flex flex-col gap-6 items-center">
      {/* Circle stack */}
      <div className="flex -space-x-4">
        {AVATARS.map((src, i) => (
          <Mask
            key={i}
            shape="circle"
            src={src}
            alt={\`Avatar \${i + 1}\`}
            className="w-12 h-12 border-2 border-base-100"
          />
        ))}
      </div>
      {/* Hexagon stack */}
      <div className="flex -space-x-3">
        {AVATARS.map((src, i) => (
          <Mask
            key={i}
            shape="hexagon"
            src={src}
            alt={\`Avatar \${i + 1}\`}
            className="w-12 h-12"
          />
        ))}
      </div>
      {/* Squircle stack */}
      <div className="flex -space-x-3">
        {AVATARS.map((src, i) => (
          <Mask
            key={i}
            shape="squircle"
            src={src}
            alt={\`Avatar \${i + 1}\`}
            className="w-12 h-12"
          />
        ))}
      </div>
    </div>
  );
}
`,
  "mask-half": `import Mask from "@/components/ui/mask";

export function MaskHalf() {
  return (
    <div className="flex items-center gap-1">
      <Mask shape="star-2" half="1" src="https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp" alt="half star 1" className="w-16 h-16 bg-yellow-400" />
      <Mask shape="star-2" half="2" src="https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp" alt="half star 2" className="w-16 h-16 bg-yellow-400" />
    </div>
  );
}
`,
  "mask-team": `import Mask from "@/components/ui/mask";

const TEAM = [
  { name: "Sarah K.",  role: "CEO",             src: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" },
  { name: "Marcus L.", role: "CTO",             src: "https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp" },
  { name: "Priya M.",  role: "Head of Design",  src: "https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp" },
  { name: "Tom R.",    role: "Lead Engineer",   src: "https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp" },
];

export function MaskTeam() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 justify-items-center">
      {TEAM.map(({ name, role, src }) => (
        <div key={name} className="flex flex-col items-center gap-3">
          <Mask
            shape="squircle"
            src={src}
            alt={name}
            className="w-20 h-20"
          />
          <div className="text-center">
            <p className="font-semibold text-sm">{name}</p>
            <p className="text-xs text-base-content/50">{role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
`,
  "mockup-browser-colored": `import { MockupBrowser } from "@/components/ui/mockup";

export function MockupBrowserColored() {
  return (
    <MockupBrowser className="bg-base-200 border-base-300">
      <MockupBrowser.Toolbar url="https://example.com" />
      <div className="grid place-content-center h-52 text-base-content/40 text-sm">
        Page content goes here
      </div>
    </MockupBrowser>
  );
}
`,
  "mockup-browser-default": `import { MockupBrowser } from "@/components/ui/mockup";

export function MockupBrowserDefault() {
  return (
    <MockupBrowser>
      <MockupBrowser.Toolbar url="https://example.com" />
      <div className="grid place-content-center border-t border-base-300 h-52 text-base-content/40 text-sm">
        Page content goes here
      </div>
    </MockupBrowser>
  );
}
`,
  "mockup-browser-saas": `import { MockupBrowser } from "@/components/ui/mockup";

export function MockupBrowserSaas() {
  return (
    <MockupBrowser className="border-base-300 shadow-xl">
      <MockupBrowser.Toolbar url="https://app.acme.io/dashboard" />
      <div className="border-t border-base-300 bg-base-200 p-6 h-56">
        <div className="grid grid-cols-3 gap-4 mb-4">
          {[
            { label: "Revenue",  value: "$48,200", badge: "+24%" },
            { label: "Users",    value: "3,842",   badge: "+12%" },
            { label: "Requests", value: "1.2M",    badge: "+8%"  },
          ].map(({ label, value, badge }) => (
            <div key={label} className="card bg-base-100 shadow-sm">
              <div className="card-body py-3 px-4 gap-1">
                <p className="text-xs text-base-content/40">{label}</p>
                <div className="flex items-end gap-2">
                  <p className="text-xl font-bold">{value}</p>
                  <span className="text-xs text-success mb-0.5">{badge}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body py-3 px-4">
            <div className="flex gap-1 items-end h-10">
              {[40,65,45,80,55,90,70,95,60,85,75,100,60,80,70].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm bg-primary/30" style={{ height: \`\${h}%\` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </MockupBrowser>
  );
}
`,
  "mockup-code-colored": `import { MockupCode } from "@/components/ui/mockup";

export function MockupCodeColored() {
  return (
    <MockupCode className="bg-primary text-primary-content">
      <MockupCode.Line prefix="$">npx create-next-app@latest</MockupCode.Line>
      <MockupCode.Line prefix=">" className="opacity-70">scaffolding project...</MockupCode.Line>
      <MockupCode.Line prefix=">" className="opacity-70">Done! Run: npm run dev</MockupCode.Line>
    </MockupCode>
  );
}
`,
  "mockup-code-default": `import { MockupCode } from "@/components/ui/mockup";

export function MockupCodeDefault() {
  return (
    <MockupCode>
      <MockupCode.Line prefix="$">npm install daisyui</MockupCode.Line>
    </MockupCode>
  );
}
`,
  "mockup-code-highlight": `import { MockupCode } from "@/components/ui/mockup";

export function MockupCodeHighlight() {
  return (
    <MockupCode>
      <MockupCode.Line prefix="1">import daisyui from "daisyui"</MockupCode.Line>
      <MockupCode.Line prefix="2">{"  "}</MockupCode.Line>
      <MockupCode.Line prefix="3" className="bg-warning text-warning-content">
        plugins: [daisyui], // ← add this
      </MockupCode.Line>
      <MockupCode.Line prefix="4">{"  "}</MockupCode.Line>
      <MockupCode.Line prefix="5">export default config</MockupCode.Line>
    </MockupCode>
  );
}
`,
  "mockup-code-multiline": `import { MockupCode } from "@/components/ui/mockup";

export function MockupCodeMultiline() {
  return (
    <MockupCode>
      <MockupCode.Line prefix="$">npm install daisyui</MockupCode.Line>
      <MockupCode.Line prefix=">" className="text-warning">installing...</MockupCode.Line>
      <MockupCode.Line prefix=">" className="text-success">Done!</MockupCode.Line>
    </MockupCode>
  );
}
`,
  "mockup-phone-app": `import { MockupPhone } from "@/components/ui/mockup";

export function MockupPhoneApp() {
  return (
    <MockupPhone>
      <MockupPhone.Camera />
      <MockupPhone.Display className="bg-base-200 flex flex-col">
        {/* Status bar */}
        <div className="bg-base-300 px-5 py-2 flex justify-between text-xs text-base-content/50">
          <span>9:41</span>
          <span>●●●</span>
        </div>
        {/* Header */}
        <div className="px-5 pt-4 pb-2">
          <p className="text-xs text-base-content/40">Good morning</p>
          <p className="font-bold text-lg">Dashboard</p>
        </div>
        {/* Cards */}
        <div className="px-4 flex flex-col gap-3">
          {[
            { label: "Balance",  value: "$4,820", color: "bg-primary text-primary-content"   },
            { label: "Spending", value: "$1,240", color: "bg-secondary text-secondary-content" },
          ].map(({ label, value, color }) => (
            <div key={label} className={\`card \${color} shadow-sm\`}>
              <div className="card-body py-3 px-4 gap-0">
                <p className="text-xs opacity-70">{label}</p>
                <p className="text-2xl font-extrabold">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </MockupPhone.Display>
    </MockupPhone>
  );
}
`,
  "mockup-phone-default": `import { MockupPhone } from "@/components/ui/mockup";

export function MockupPhoneDefault() {
  return (
    <MockupPhone>
      <MockupPhone.Camera />
      <MockupPhone.Display className="bg-neutral-900 text-white grid place-content-center text-sm">
        It&apos;s Glowtime.
      </MockupPhone.Display>
    </MockupPhone>
  );
}
`,
  "mockup-window-colored": `import { MockupWindow } from "@/components/ui/mockup";

export function MockupWindowColored() {
  return (
    <MockupWindow className="bg-base-200 border-base-300">
      <div className="grid place-content-center h-52 text-base-content/40 text-sm">
        Window content goes here
      </div>
    </MockupWindow>
  );
}
`,
  "mockup-window-default": `import { MockupWindow } from "@/components/ui/mockup";

export function MockupWindowDefault() {
  return (
    <MockupWindow>
      <div className="grid place-content-center border-t border-base-300 h-52 text-base-content/40 text-sm">
        Window content goes here
      </div>
    </MockupWindow>
  );
}
`,
  "stat-centered": `import { Stat } from "@/components/ui/stat";

export function StatCentered() {
  return (
    <Stat direction="vertical">
      <Stat.Item centered>
        <Stat.Title>Total Likes</Stat.Title>
        <Stat.Value>25.6K</Stat.Value>
        <Stat.Desc>↗︎ 2.3K (9%)</Stat.Desc>
      </Stat.Item>
      <Stat.Item centered>
        <Stat.Title>Page Views</Stat.Title>
        <Stat.Value>2.6M</Stat.Value>
        <Stat.Desc>↘︎ 90 (14%)</Stat.Desc>
      </Stat.Item>
    </Stat>
  );
}
`,
  "stat-default": `import { Stat } from "@/components/ui/stat";

export function StatDefault() {
  return (
    <Stat>
      <Stat.Item>
        <Stat.Title>Total Page Views</Stat.Title>
        <Stat.Value>89,400</Stat.Value>
        <Stat.Desc>21% more than last month</Stat.Desc>
      </Stat.Item>
      <Stat.Item>
        <Stat.Title>New Users</Stat.Title>
        <Stat.Value>4,200</Stat.Value>
        <Stat.Desc>↗︎ 400 (22%)</Stat.Desc>
      </Stat.Item>
      <Stat.Item>
        <Stat.Title>Revenue</Stat.Title>
        <Stat.Value>$12,600</Stat.Value>
        <Stat.Desc>↘︎ 90 (14%)</Stat.Desc>
      </Stat.Item>
    </Stat>
  );
}
`,
  "stat-vertical": `import { Stat } from "@/components/ui/stat";

export function StatVertical() {
  return (
    <Stat direction="vertical">
      <Stat.Item>
        <Stat.Title>Downloads</Stat.Title>
        <Stat.Value>31K</Stat.Value>
        <Stat.Desc>Jan 1st - Feb 1st</Stat.Desc>
      </Stat.Item>
      <Stat.Item>
        <Stat.Title>New Registers</Stat.Title>
        <Stat.Value>4,200</Stat.Value>
        <Stat.Desc>↗︎ 400 (22%)</Stat.Desc>
      </Stat.Item>
    </Stat>
  );
}
`,
  "stat-with-figure": `import { Stat } from "@/components/ui/stat";

export function StatWithFigure() {
  return (
    <Stat>
      <Stat.Item>
        <Stat.Figure className="text-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-8 w-8 stroke-current">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </Stat.Figure>
        <Stat.Title>Downloads</Stat.Title>
        <Stat.Value className="text-secondary">31K</Stat.Value>
        <Stat.Desc>Jan 1st - Feb 1st</Stat.Desc>
      </Stat.Item>
      <Stat.Item>
        <Stat.Figure className="text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-8 w-8 stroke-current">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </Stat.Figure>
        <Stat.Title>New Users</Stat.Title>
        <Stat.Value className="text-primary">4,200</Stat.Value>
        <Stat.Desc>↗︎ 400 (22%)</Stat.Desc>
      </Stat.Item>
    </Stat>
  );
}
`,
  "table-bordered": `import Table from "@/components/ui/table";

export function TableBordered() {
  return (
    <Table bordered>
      <thead>
        <tr><th>Product</th><th>Price</th><th>Stock</th></tr>
      </thead>
      <tbody>
        <tr><td>Widget A</td><td>$9.99</td><td>In stock</td></tr>
        <tr><td>Widget B</td><td>$14.99</td><td>Low stock</td></tr>
        <tr><td>Widget C</td><td>$4.99</td><td>Out of stock</td></tr>
      </tbody>
    </Table>
  );
}
`,
  "table-default": `import Table from "@/components/ui/table";

export function TableDefault() {
  return (
    <Table>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Role</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>1</td><td>Alice Johnson</td><td>Admin</td><td><span className="badge badge-success badge-sm">Active</span></td></tr>
        <tr><td>2</td><td>Bob Martinez</td><td>Editor</td><td><span className="badge badge-success badge-sm">Active</span></td></tr>
        <tr><td>3</td><td>Carol White</td><td>Viewer</td><td><span className="badge badge-ghost badge-sm">Inactive</span></td></tr>
      </tbody>
    </Table>
  );
}
`,
  "table-sizes": `import Table from "@/components/ui/table";

const rows = [
  { name: "Alice", role: "Admin" },
  { name: "Bob", role: "Editor" },
];

export function TableSizes() {
  return (
    <div className="flex flex-col gap-4">
      {(["xs", "sm", "md", "lg"] as const).map((size) => (
        <div key={size}>
          <p className="text-xs text-base-content/60 mb-1 uppercase">{size}</p>
          <Table size={size}>
            <thead><tr><th>Name</th><th>Role</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.name}><td>{r.name}</td><td>{r.role}</td></tr>)}</tbody>
          </Table>
        </div>
      ))}
    </div>
  );
}
`,
  "table-zebra": `import Table from "@/components/ui/table";

export function TableZebra() {
  return (
    <Table zebra>
      <thead>
        <tr><th>Name</th><th>Job</th><th>Favourite Color</th></tr>
      </thead>
      <tbody>
        <tr><td>Cy Ganderton</td><td>Quality Control</td><td>Blue</td></tr>
        <tr><td>Hart Hagerty</td><td>Desktop Support</td><td>Purple</td></tr>
        <tr><td>Brice Swyre</td><td>Tax Accountant</td><td>Red</td></tr>
        <tr><td>Marjy Ferencz</td><td>Office Assistant</td><td>Crimson</td></tr>
      </tbody>
    </Table>
  );
}
`,
  "timeline-both-sides": `import { Timeline } from "@/components/ui/timeline";

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
  </svg>
);

export function TimelineBothSides() {
  return (
    <Timeline snapIcon>
      <Timeline.Item first>
        <Timeline.Start box>Plan</Timeline.Start>
        <Timeline.Middle className="text-primary"><CheckIcon /></Timeline.Middle>
      </Timeline.Item>
      <Timeline.Item>
        <Timeline.Start box>Design</Timeline.Start>
        <Timeline.Middle className="text-primary"><CheckIcon /></Timeline.Middle>
        <Timeline.End box>Research</Timeline.End>
      </Timeline.Item>
      <Timeline.Item>
        <Timeline.Middle className="text-primary"><CheckIcon /></Timeline.Middle>
        <Timeline.End box>Build</Timeline.End>
      </Timeline.Item>
      <Timeline.Item last>
        <Timeline.Middle><CheckIcon /></Timeline.Middle>
        <Timeline.End box>Launch</Timeline.End>
      </Timeline.Item>
    </Timeline>
  );
}
`,
  "timeline-colored": `import { Timeline } from "@/components/ui/timeline";

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
  </svg>
);

export function TimelineColored() {
  const steps = [
    { label: "Order placed", color: "bg-primary", textColor: "text-primary" },
    { label: "Processing", color: "bg-secondary", textColor: "text-secondary" },
    { label: "Shipped", color: "bg-accent", textColor: "text-accent" },
    { label: "Delivered", color: "", textColor: "" },
  ];

  return (
    <Timeline>
      {steps.map((step, i) => (
        <Timeline.Item key={step.label} first={i === 0} last={i === steps.length - 1} lineColor={step.color}>
          <Timeline.Middle className={step.textColor || "text-base-content/30"}><CheckIcon /></Timeline.Middle>
          <Timeline.End box>{step.label}</Timeline.End>
        </Timeline.Item>
      ))}
    </Timeline>
  );
}
`,
  "timeline-default": `import { Timeline } from "@/components/ui/timeline";

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
  </svg>
);

export function TimelineDefault() {
  return (
    <Timeline>
      <Timeline.Item first>
        <Timeline.Middle className="text-primary"><CheckIcon /></Timeline.Middle>
        <Timeline.End box>First milestone</Timeline.End>
      </Timeline.Item>
      <Timeline.Item>
        <Timeline.Middle className="text-primary"><CheckIcon /></Timeline.Middle>
        <Timeline.End box>Second milestone</Timeline.End>
      </Timeline.Item>
      <Timeline.Item>
        <Timeline.Middle><CheckIcon /></Timeline.Middle>
        <Timeline.End box>Third milestone</Timeline.End>
      </Timeline.Item>
      <Timeline.Item last>
        <Timeline.Middle><CheckIcon /></Timeline.Middle>
        <Timeline.End box>Final step</Timeline.End>
      </Timeline.Item>
    </Timeline>
  );
}
`,
  "timeline-vertical": `import { Timeline } from "@/components/ui/timeline";

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
  </svg>
);

export function TimelineVertical() {
  const steps = [
    { year: "1984", label: "First Macintosh" },
    { year: "1998", label: "iMac" },
    { year: "2001", label: "iPod" },
    { year: "2007", label: "iPhone" },
    { year: "2010", label: "iPad" },
  ];

  return (
    <Timeline direction="vertical" compact>
      {steps.map((step, i) => (
        <Timeline.Item key={step.year} first={i === 0} last={i === steps.length - 1}>
          <Timeline.Start>{step.year}</Timeline.Start>
          <Timeline.Middle className="text-primary"><CheckIcon /></Timeline.Middle>
          <Timeline.End box>{step.label}</Timeline.End>
        </Timeline.Item>
      ))}
    </Timeline>
  );
}
`,
  "hover-3d-card": `import Hover3D from "@/components/ui/hover-3d";

export function Hover3DCard() {
  return (
    <div className="grid gap-6 lg:grid-cols-3 md:grid-cols-2">
      <Hover3D>
        {/* content */}
        <figure className="  rounded-2xl">
          <img
            src="https://img.daisyui.com/images/stock/card-1.webp?x"
            alt="Tailwind CSS 3D card"
          />
        </figure>
      </Hover3D>

      <Hover3D>
        {/* content */}
        <figure className=" rounded-2xl">
          <img
            src="https://img.daisyui.com/images/stock/card-2.webp?x"
            alt="Tailwind CSS 3D hover"
          />
        </figure>
      </Hover3D>

      <Hover3D>
        {/* content */}
        <figure className=" rounded-2xl">
          <img
            src="https://img.daisyui.com/images/stock/card-3.webp?x"
            alt="Tailwind CSS 3D hover"
          />
        </figure>
      </Hover3D>
    </div>
  );
}

`,
  "hover-3d-default": `import Hover3D from "@/components/ui/hover-3d";

export function Hover3DDefault() {
  return (
    <Hover3D className=" ">
      {/* content */}
      <figure className="max-w-100 rounded-2xl">
        <img
          src="https://img.daisyui.com/images/stock/creditcard.webp"
          alt="3D card"
        />
      </figure>
    </Hover3D>
  );
}
`,
  "hover-gallery-default": `import HoverGallery from "@/components/ui/hover-gallery";

const images = [
  { src: "https://picsum.photos/seed/a/200/200", alt: "Photo 1" },
  { src: "https://picsum.photos/seed/b/200/200", alt: "Photo 2" },
  { src: "https://picsum.photos/seed/c/200/200", alt: "Photo 3" },
  { src: "https://picsum.photos/seed/d/200/200", alt: "Photo 4" },
  { src: "https://picsum.photos/seed/e/200/200", alt: "Photo 5" },
];

export function HoverGalleryDefault() {
  return <HoverGallery images={images} />;
}
`,
  "hover-gallery-wide": `import HoverGallery from "@/components/ui/hover-gallery";

const images = [
  { src: "https://picsum.photos/seed/f/200/200", alt: "Photo 1" },
  { src: "https://picsum.photos/seed/g/200/200", alt: "Photo 2" },
  { src: "https://picsum.photos/seed/h/200/200", alt: "Photo 3" },
  { src: "https://picsum.photos/seed/i/200/200", alt: "Photo 4" },
  { src: "https://picsum.photos/seed/j/200/200", alt: "Photo 5" },
  { src: "https://picsum.photos/seed/k/200/200", alt: "Photo 6" },
];

export function HoverGalleryWide() {
  return <HoverGallery images={images} maxWidth="max-w-80" />;
}
`,
  "speed-dial-default": `import { SpeedDial } from "@/components/ui/speed-dial";

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const PenIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.5-6.5M3 21l4-1.5L20.5 7a2.121 2.121 0 00-3-3L4.5 17 3 21z" />
  </svg>
);

const ShareIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

export function SpeedDialDefault() {
  return (
    <div className="flex    items-center justify-center h-48">
      <SpeedDial className="absolute z-0">
        <SpeedDial.Trigger><PlusIcon /></SpeedDial.Trigger>
        <SpeedDial.Action label="Edit"><PenIcon /></SpeedDial.Action>
        <SpeedDial.Action label="Share"><ShareIcon /></SpeedDial.Action>
        <SpeedDial.Action label="Delete"><TrashIcon /></SpeedDial.Action>
      </SpeedDial>
    </div>
  );
}
`,
  "speed-dial-flower": `import { SpeedDial } from "@/components/ui/speed-dial";

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const BellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const CogIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export function SpeedDialFlower() {
  return (
    <div className="flex items-center justify-center h-48">
      <SpeedDial variant="flower" className="absolute z-0">
        <SpeedDial.MainTrigger><PlusIcon /></SpeedDial.MainTrigger>
        <SpeedDial.Action><HomeIcon /></SpeedDial.Action>
        <SpeedDial.Action><BellIcon /></SpeedDial.Action>
        <SpeedDial.Action><CogIcon /></SpeedDial.Action>
      </SpeedDial>
    </div>
  );
}
`,
  "swap-controlled": `"use client";

import * as React from "react";
import { Swap } from "@/components/ui/swap";

export function SwapControlled() {
  const [active, setActive] = React.useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <Swap effect="rotate" checked={active} onChange={setActive}>
        <Swap.On className="text-4xl">🔊</Swap.On>
        <Swap.Off className="text-4xl">🔇</Swap.Off>
      </Swap>
      <p className="text-sm text-base-content/60">
        Sound: <strong>{active ? "on" : "off"}</strong>
      </p>
    </div>
  );
}
`,
  "swap-default": `import { Swap } from "@/components/ui/swap";

export function SwapDefault() {
  return (
    <Swap defaultChecked>
      <Swap.On className="text-xl font-bold">ON</Swap.On>
      <Swap.Off className="text-xl font-bold">OFF</Swap.Off>
    </Swap>
  );
}
`,
  "swap-flip": `import { Swap } from "@/components/ui/swap";

export function SwapFlip() {
  return (
    <Swap effect="flip" defaultChecked>
      <Swap.On className="text-4xl">😄</Swap.On>
      <Swap.Off className="text-4xl">😑</Swap.Off>
    </Swap>
  );
}
`,
  "swap-rotate": `import { Swap } from "@/components/ui/swap";

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="light mode">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="dark mode">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

export function SwapRotate() {
  return (
    <Swap effect="rotate" defaultChecked>
      <Swap.On><SunIcon /></Swap.On>
      <Swap.Off><MoonIcon /></Swap.Off>
    </Swap>
  );
}
`,
  "swap-text": `import { Swap } from "@/components/ui/swap";

export function SwapText() {
  return (
    <div className="flex gap-6">
      <Swap defaultChecked className="text-lg font-semibold">
        <Swap.On className="text-success">Active</Swap.On>
        <Swap.Off className="text-error">Inactive</Swap.Off>
      </Swap>
      <Swap effect="flip" className="text-lg font-semibold">
        <Swap.On className="text-primary">Subscribed</Swap.On>
        <Swap.Off className="text-base-content/50">Unsubscribed</Swap.Off>
      </Swap>
    </div>
  );
}
`,
  "text-rotate-centered": `import { TextRotate } from "@/components/ui/text-rotate";

export function TextRotateCentered() {
  return (
    <div className="text-center">
      <p className="text-base-content/60 text-sm mb-1">Currently showing</p>
      <TextRotate centered className="text-2xl font-semibold text-secondary">
        <TextRotate.List>
          <TextRotate.Item>Tailwind CSS</TextRotate.Item>
          <TextRotate.Item>DaisyUI</TextRotate.Item>
          <TextRotate.Item>React</TextRotate.Item>
        </TextRotate.List>
      </TextRotate>
    </div>
  );
}
`,
  "text-rotate-default": `import { TextRotate } from "@/components/ui/text-rotate";

export function TextRotateDefault() {
  return (
    <TextRotate>
      <TextRotate.List>
        <TextRotate.Item>React</TextRotate.Item>
        <TextRotate.Item>Vue</TextRotate.Item>
        <TextRotate.Item>Svelte</TextRotate.Item>
        <TextRotate.Item>Angular</TextRotate.Item>
      </TextRotate.List>
    </TextRotate>
  );
}
`,
  "text-rotate-inline": `import { TextRotate } from "@/components/ui/text-rotate";

export function TextRotateInline() {
  return (
    <h2 className="text-3xl font-bold text-center">
      Build with{" "}
      <TextRotate className="text-primary">
        <TextRotate.List>
          <TextRotate.Item>speed</TextRotate.Item>
          <TextRotate.Item>style</TextRotate.Item>
          <TextRotate.Item>confidence</TextRotate.Item>
          <TextRotate.Item>daisyUI</TextRotate.Item>
        </TextRotate.List>
      </TextRotate>
    </h2>
  );
}
`,
  "theme-controller-default": `import ThemeController from "@/components/ui/theme-controller";

export function ThemeControllerDefault() {
  return <ThemeController />;
}
`,
  "theme-controller-navbar": `import ThemeController from "@/components/ui/theme-controller";
import Button from "@/components/ui/button";

export function ThemeControllerNavbar() {
  return (
    <div className="navbar bg-base-100 rounded-box border border-base-300 shadow-sm">
      <div className="flex-1">
        <span className="text-xl font-bold px-2">MyApp</span>
      </div>
      <div className="flex-none gap-2 px-2">
        <ThemeController />
        <Button color="primary" size="sm">Sign in</Button>
      </div>
    </div>
  );
}
`,
  "theme-controller-swap": `"use client";

import * as React from "react";
import { Swap } from "@/components/ui/swap";

export function ThemeControllerSwap() {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    document.querySelector("html")?.setAttribute("data-theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <label className="flex cursor-pointer items-center gap-3">
      <span className="text-sm font-medium">Light</span>
      <Swap
        effect="rotate"
        checked={isDark}
        onChange={setIsDark}
        className="text-base-content"
      >
        <Swap.On>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </Swap.On>
        <Swap.Off>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </Swap.Off>
      </Swap>
      <span className="text-sm font-medium">Dark</span>
    </label>
  );
}
`,
  "alert-default": `import Alert from "@/components/ui/alert";

export function AlertDefault() {
  return (
    <Alert>
      <span>12 unread messages. Tap to see.</span>
    </Alert>
  );
}
`,
  "alert-styles": `import Alert from "@/components/ui/alert";

export function AlertStyles() {
  return (
    <div className="flex flex-col gap-3 w-full max-w-sm">
      <Alert variant="info" style="solid"><span>Solid style alert</span></Alert>
      <Alert variant="info" style="soft"><span>Soft style alert</span></Alert>
      <Alert variant="info" style="outline"><span>Outline style alert</span></Alert>
      <Alert variant="info" style="dash"><span>Dash style alert</span></Alert>
    </div>
  );
}
`,
  "alert-variants": `import Alert from "@/components/ui/alert";

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const WarnIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

const ErrorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export function AlertVariants() {
  return (
    <div className="flex flex-col gap-3 w-full max-w-sm">
      <Alert variant="info"><InfoIcon /><span>New software update available.</span></Alert>
      <Alert variant="success"><CheckIcon /><span>Your purchase has been confirmed!</span></Alert>
      <Alert variant="warning"><WarnIcon /><span>Warning: invalid email address.</span></Alert>
      <Alert variant="error"><ErrorIcon /><span>Error! Task failed successfully.</span></Alert>
    </div>
  );
}
`,
  "loading-colors": `import Loading from "@/components/ui/loading";

export function LoadingColors() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Loading color="primary" />
      <Loading color="secondary" />
      <Loading color="accent" />
      <Loading color="info" />
      <Loading color="success" />
      <Loading color="warning" />
      <Loading color="error" />
    </div>
  );
}
`,
  "loading-default": `import Loading from "@/components/ui/loading";

export function LoadingDefault() {
  return <Loading />;
}
`,
  "loading-sizes": `import Loading from "@/components/ui/loading";

export function LoadingSizes() {
  return (
    <div className="flex items-center gap-4">
      <Loading size="xs" />
      <Loading size="sm" />
      <Loading size="md" />
      <Loading size="lg" />
      <Loading size="xl" />
    </div>
  );
}
`,
  "loading-variants": `import Loading from "@/components/ui/loading";

export function LoadingVariants() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Loading variant="spinner" />
      <Loading variant="dots" />
      <Loading variant="ring" />
      <Loading variant="ball" />
      <Loading variant="bars" />
      <Loading variant="infinity" />
    </div>
  );
}
`,
  "modal-default": `"use client";
import { Modal, useModal } from "@/components/ui/modal";
import Button from "@/components/ui/button";

export function ModalDefault() {
  const { ref, open, close } = useModal();

  return (
    <>
      <Button onClick={open}>Open modal</Button>

      <Modal ref={ref} onClose={close}>
        <Modal.Box>
          <Modal.Close />
          <Modal.Header title="Hello!" description="Press ESC key or click outside to close" />
          <Modal.Actions>
            <form method="dialog">
              <Button>Close</Button>
            </form>
          </Modal.Actions>
        </Modal.Box>
      </Modal>
    </>
  );
}
`,
  "modal-responsive": `"use client";
import { Modal, useModal } from "@/components/ui/modal";
import Button from "@/components/ui/button";

export function ModalResponsive() {
  const { ref, open, close } = useModal();

  return (
    <>
      <Button onClick={open}>Open modal</Button>

      <Modal ref={ref} onClose={close} responsive>
        <Modal.Box>
          <Modal.Header
            title="Responsive modal"
            description="Opens at bottom on mobile, center on desktop."
          />
          <Modal.Actions>
            <form method="dialog">
              <Button color="primary">Accept</Button>
            </form>
          </Modal.Actions>
        </Modal.Box>
      </Modal>
    </>
  );
}
`,
  "modal-with-actions": `"use client";
import { Modal, useModal } from "@/components/ui/modal";
import Button from "@/components/ui/button";

export function ModalWithActions() {
  const { ref, open, close } = useModal();

  return (
    <>
      <Button onClick={open}>Open modal</Button>

      <Modal ref={ref} onClose={close}>
        <Modal.Box>
          <Modal.Close />
          <Modal.Header
            title="Are you sure?"
            description="This action cannot be undone. This will permanently delete your account."
          />
          <Modal.Actions>
            <form method="dialog">
              <Button>Cancel</Button>
            </form>
            <Button color="error">Delete account</Button>
          </Modal.Actions>
        </Modal.Box>
      </Modal>
    </>
  );
}
`,
  "progress-colors": `import Progress from "@/components/ui/progress";

export function ProgressColors() {
  return (
    <div className="space-y-4 w-full max-w-sm">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Neutral</p>
        <Progress color="neutral" value={65} max={100} className="w-full" />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Primary</p>
        <Progress color="primary" value={65} max={100} className="w-full" />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Secondary</p>
        <Progress color="secondary" value={65} max={100} className="w-full" />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Accent</p>
        <Progress color="accent" value={65} max={100} className="w-full" />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Info</p>
        <Progress color="info" value={65} max={100} className="w-full" />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Success</p>
        <Progress color="success" value={65} max={100} className="w-full" />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Warning</p>
        <Progress color="warning" value={65} max={100} className="w-full" />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Error</p>
        <Progress color="error" value={65} max={100} className="w-full" />
      </div>
    </div>
  );
}
`,
  "progress-default": `import Progress from "@/components/ui/progress";

export function ProgressDefault() {
  return (
    <div className="flex flex-col gap-2 items-center w-full max-w-sm">
      <Progress value={0} max={100} className="w-full" />
      <Progress value={10} max={100} className="w-full" />
      <Progress value={40} max={100} className="w-full" />
      <Progress value={70} max={100} className="w-full" />
      <Progress value={100} max={100} className="w-full" />
    </div>
  );
}
`,
  "progress-indeterminate": `import Progress from "@/components/ui/progress";

export function ProgressIndeterminate() {
  return (
    <div className="w-full max-w-sm space-y-2">
      <Progress className="w-full" />
      <Progress color="primary" className="w-full" />
      <Progress color="success" className="w-full" />
    </div>
  );
}
`,
  "skeleton-card": `import Skeleton from "@/components/ui/skeleton";

export function SkeletonCard() {
  return (
    <div className="card bg-base-100 shadow-sm w-72">
      <div className="card-body gap-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-12 rounded-full shrink-0" />
          <div className="flex flex-col gap-2 flex-1">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        <Skeleton className="h-24 w-full rounded-lg" />
        <div className="flex gap-2">
          <Skeleton className="h-8 flex-1 rounded-btn" />
          <Skeleton className="h-8 flex-1 rounded-btn" />
        </div>
      </div>
    </div>
  );
}
`,
  "skeleton-default": `import Skeleton from "@/components/ui/skeleton";

export function SkeletonDefault() {
  return (
    <div className="flex flex-col gap-4 w-52">
      <Skeleton className="h-32 w-full rounded-xl" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}
`,
  "skeleton-text": `import Skeleton from "@/components/ui/skeleton";

export function SkeletonText() {
  return (
      <Skeleton variant="text">Loading...</Skeleton>
  );
}
`,
  "status-bounce": `import Status from "@/components/ui/status";

export function StatusBounce() {
  return (
    <div className="flex items-center gap-2">
      <Status color="info" className="animate-bounce" />
      <span>Unread messages</span>
    </div>
  );
}
`,
  "status-colors": `import Status from "@/components/ui/status";

export function StatusColors() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Status color="neutral" />
        <Status color="primary" />
        <Status color="secondary" />
        <Status color="accent" />
      </div>
      <div className="flex items-center gap-4">
        <Status color="info" />
        <Status color="success" />
        <Status color="warning" />
        <Status color="error" />
      </div>
    </div>
  );
}
`,
  "status-default": `import Status from "@/components/ui/status";

export function StatusDefault() {
  return <Status />;
}
`,
  "status-ping": `import Status from "@/components/ui/status";

export function StatusPing() {
  return (
    <div className="flex items-center gap-2">
      <div className="inline-grid *:[grid-area:1/1]">
        <Status color="error" className="animate-ping" />
        <Status color="error" />
      </div>
      <span>Server is down</span>
    </div>
  );
}
`,
  "status-sizes": `import Status from "@/components/ui/status";

export function StatusSizes() {
  return (
    <div className="flex items-center gap-4">
      <Status size="xs" color="primary" />
      <Status size="sm" color="primary" />
      <Status size="md" color="primary" />
      <Status size="lg" color="primary" />
      <Status size="xl" color="primary" />
    </div>
  );
}
`,
  "toast-default": `"use client";

import { toast, Toaster } from "@/components/ui/toast";
import Button from "@/components/ui/button";

export function ToastDefault() {
  return (
    <div className="flex flex-wrap gap-2">
      <Toaster />
      <Button onClick={() => toast("Event has been created")}>Default</Button>
      <Button color="info" onClick={() => toast.info("New message received")}>Info</Button>
      <Button color="success" onClick={() => toast.success("Changes saved successfully")}>Success</Button>
      <Button color="warning" onClick={() => toast.warning("Low storage remaining")}>Warning</Button>
      <Button color="error" onClick={() => toast.error("Failed to save changes")}>Error</Button>
    </div>
  );
}
`,
  "tooltip-colors": `import { Tooltip } from "@/components/ui/tooltip";
import Button from "@/components/ui/button";

export function TooltipColors() {
  return (
    <div className="flex flex-wrap gap-4 justify-center p-4">
      <Tooltip content="Primary" color="primary">
        <Tooltip.Trigger>
          <Button color="primary" size="sm">Primary</Button>
        </Tooltip.Trigger>
      </Tooltip>
      <Tooltip content="Secondary" color="secondary">
        <Tooltip.Trigger>
          <Button color="secondary" size="sm">Secondary</Button>
        </Tooltip.Trigger>
      </Tooltip>
      <Tooltip content="Accent" color="accent">
        <Tooltip.Trigger>
          <Button color="accent" size="sm">Accent</Button>
        </Tooltip.Trigger>
      </Tooltip>
      <Tooltip content="Info" color="info">
        <Tooltip.Trigger>
          <Button color="info" size="sm">Info</Button>
        </Tooltip.Trigger>
      </Tooltip>
      <Tooltip content="Success" color="success">
        <Tooltip.Trigger>
          <Button color="success" size="sm">Success</Button>
        </Tooltip.Trigger>
      </Tooltip>
      <Tooltip content="Warning" color="warning">
        <Tooltip.Trigger>
          <Button color="warning" size="sm">Warning</Button>
        </Tooltip.Trigger>
      </Tooltip>
      <Tooltip content="Error" color="error">
        <Tooltip.Trigger>
          <Button color="error" size="sm">Error</Button>
        </Tooltip.Trigger>
      </Tooltip>
    </div>
  );
}
`,
  "tooltip-default": `import { Tooltip } from "@/components/ui/tooltip";
import Button from "@/components/ui/button";

export function TooltipDefault() {
  return (
    <Tooltip content="Hello, tooltip!">
      <Tooltip.Trigger>
        <Button>Hover me</Button>
      </Tooltip.Trigger>
    </Tooltip>
  );
}
`,
  "tooltip-placements": `import { Tooltip } from "@/components/ui/tooltip";
import Button from "@/components/ui/button";

export function TooltipPlacements() {
  return (
    <div className="flex flex-wrap gap-4 justify-center p-8">
      <Tooltip content="Top tooltip" placement="top">
        <Tooltip.Trigger>
          <Button size="sm">Top</Button>
        </Tooltip.Trigger>
      </Tooltip>
      <Tooltip content="Bottom tooltip" placement="bottom">
        <Tooltip.Trigger>
          <Button size="sm">Bottom</Button>
        </Tooltip.Trigger>
      </Tooltip>
      <Tooltip content="Left tooltip" placement="left">
        <Tooltip.Trigger>
          <Button size="sm">Left</Button>
        </Tooltip.Trigger>
      </Tooltip>
      <Tooltip content="Right tooltip" placement="right">
        <Tooltip.Trigger>
          <Button size="sm">Right</Button>
        </Tooltip.Trigger>
      </Tooltip>
    </div>
  );
}
`,
  "button-colors": `import Button from "@/components/ui/button";

export function ButtonColors() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button color="neutral">Neutral</Button>
      <Button color="primary">Primary</Button>
      <Button color="secondary">Secondary</Button>
      <Button color="accent">Accent</Button>
      <Button color="info">Info</Button>
      <Button color="success">Success</Button>
      <Button color="warning">Warning</Button>
      <Button color="error">Error</Button>
    </div>
  );
}
`,
  "button-dash": `import Button from "@/components/ui/button";

export function ButtonDash() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="dash">Default</Button>
      <Button color="neutral" variant="dash">Neutral</Button>
      <Button color="primary" variant="dash">Primary</Button>
      <Button color="secondary" variant="dash">Secondary</Button>
      <Button color="accent" variant="dash">Accent</Button>
      <Button color="info" variant="dash">Info</Button>
      <Button color="success" variant="dash">Success</Button>
      <Button color="warning" variant="dash">Warning</Button>
      <Button color="error" variant="dash">Error</Button>
    </div>
  );
}
`,
  "button-default": `import Button from "@/components/ui/button";

export function ButtonDefault() {
  return <Button>Click me</Button>;
}
`,
  "button-disabled": `import Button from "@/components/ui/button";

export function ButtonDisabled() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button color="primary" disabled>Disabled</Button>
      <Button color="secondary" disabled>Disabled</Button>
      <Button color="neutral" variant="outline" disabled>Disabled</Button>
    </div>
  );
}
`,
  "button-loading": `import Button from "@/components/ui/button";

export function ButtonLoading() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button color="primary" loading>Loading</Button>
      <Button color="secondary" loading>Loading</Button>
      <Button variant="ghost" loading>Loading</Button>
    </div>
  );
}
`,
  "button-outline": `import Button from "@/components/ui/button";

export function ButtonOutline() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline">Default</Button>
      <Button color="neutral" variant="outline">Neutral</Button>
      <Button color="primary" variant="outline">Primary</Button>
      <Button color="secondary" variant="outline">Secondary</Button>
      <Button color="accent" variant="outline">Accent</Button>
      <Button color="info" variant="outline">Info</Button>
      <Button color="success" variant="outline">Success</Button>
      <Button color="warning" variant="outline">Warning</Button>
      <Button color="error" variant="outline">Error</Button>
    </div>
  );
}
`,
  "button-shapes": `import Button from "@/components/ui/button";

export function ButtonShapes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button color="primary" shape="square" aria-label="Like">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </Button>
      <Button color="primary" shape="circle" aria-label="Close">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </Button>
      <Button variant="ghost" shape="square" aria-label="Search">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </Button>
      <Button variant="ghost" shape="circle" aria-label="Edit">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      </Button>
    </div>
  );
}
`,
  "button-sizes": `import Button from "@/components/ui/button";

export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs" color="primary">XSmall</Button>
      <Button size="sm" color="primary">Small</Button>
      <Button size="md" color="primary">Medium</Button>
      <Button size="lg" color="primary">Large</Button>
      <Button size="xl" color="primary">XLarge</Button>
    </div>
  );
}
`,
  "button-soft": `import Button from "@/components/ui/button";

export function ButtonSoft() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="soft">Default</Button>
      <Button color="neutral" variant="soft">Neutral</Button>
      <Button color="primary" variant="soft">Primary</Button>
      <Button color="secondary" variant="soft">Secondary</Button>
      <Button color="accent" variant="soft">Accent</Button>
      <Button color="info" variant="soft">Info</Button>
      <Button color="success" variant="soft">Success</Button>
      <Button color="warning" variant="soft">Warning</Button>
      <Button color="error" variant="soft">Error</Button>
    </div>
  );
}
`,
  "button-variants": `import Button from "@/components/ui/button";

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="default">Default</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="dash">Dash</Button>
      <Button variant="soft">Soft</Button>
    </div>
  );
}
`,
  "button-wide": `import Button from "@/components/ui/button";

export function ButtonWide() {
  return (
    <div className="flex flex-col gap-2 items-center">
      <Button color="primary" wide>Wide button</Button>
      <Button color="secondary" block>Block button</Button>
    </div>
  );
}
`,
  "checkbox-colors": `import Checkbox from "@/components/ui/checkbox";

export function CheckboxColors() {
  return (
    <div className="flex flex-wrap gap-3">
      <Checkbox color="neutral"   defaultChecked />
      <Checkbox color="primary"   defaultChecked />
      <Checkbox color="secondary" defaultChecked />
      <Checkbox color="accent"    defaultChecked />
      <Checkbox color="info"      defaultChecked />
      <Checkbox color="success"   defaultChecked />
      <Checkbox color="warning"   defaultChecked />
      <Checkbox color="error"     defaultChecked />
    </div>
  );
}
`,
  "checkbox-controlled": `"use client";

import * as React from "react";
import Checkbox from "@/components/ui/checkbox";

export function CheckboxControlled() {
  const [checked, setChecked] = React.useState(false);

  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-3">
        <Checkbox
          color="primary"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        <span className="text-sm">Accept terms and conditions</span>
      </label>
      <p className="text-sm text-base-content/60">
        State: <strong>{checked ? "checked" : "unchecked"}</strong>
      </p>
    </div>
  );
}
`,
  "checkbox-default": `import Checkbox from "@/components/ui/checkbox";

export function CheckboxDefault() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-3">
        <Checkbox defaultChecked />
        <span>Option A</span>
      </label>
      <label className="flex items-center gap-3">
        <Checkbox />
        <span>Option B</span>
      </label>
    </div>
  );
}
`,
  "checkbox-disabled": `import Checkbox from "@/components/ui/checkbox";

export function CheckboxDisabled() {
  return (
    <div className="flex items-center gap-4">
      <Checkbox disabled />
      <Checkbox disabled defaultChecked />
    </div>
  );
}
`,
  "checkbox-fieldset": `import Checkbox from "@/components/ui/checkbox";

export function CheckboxFieldset() {
  return (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-64">
      <legend className="fieldset-legend">Preferences</legend>
      <label className="label">
        <Checkbox defaultChecked />
        Email notifications
      </label>
      <label className="label">
        <Checkbox />
        SMS notifications
      </label>
      <label className="label">
        <Checkbox defaultChecked />
        Push notifications
      </label>
    </fieldset>
  );
}
`,
  "checkbox-indeterminate": `"use client";

import * as React from "react";
import Checkbox from "@/components/ui/checkbox";

export function CheckboxIndeterminate() {
  return (
    <div className="flex items-center gap-4">
      <Checkbox indeterminate />
      <Checkbox indeterminate color="primary" />
    </div>
  );
}
`,
  "checkbox-sizes": `import Checkbox from "@/components/ui/checkbox";

export function CheckboxSizes() {
  return (
    <div className="flex items-center gap-4">
      <Checkbox size="xs" defaultChecked />
      <Checkbox size="sm" defaultChecked />
      <Checkbox size="md" defaultChecked />
      <Checkbox size="lg" defaultChecked />
      <Checkbox size="xl" defaultChecked />
    </div>
  );
}
`,
  "dropdown-align": `import { Dropdown } from "@/components/ui/dropdown";

export function DropdownAlign() {
  return (
    <div className="flex flex-wrap gap-4">
      <Dropdown align="start">
        <Dropdown.Trigger>Start</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Profile</Dropdown.Item>
          <Dropdown.Item>Settings</Dropdown.Item>
          <Dropdown.Item>Logout</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
      <Dropdown align="end">
        <Dropdown.Trigger>End</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Profile</Dropdown.Item>
          <Dropdown.Item>Settings</Dropdown.Item>
          <Dropdown.Item>Logout</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
}
`,
  "dropdown-button": `import { Dropdown } from "@/components/ui/dropdown";
import Button from "@/components/ui/button";

export function DropdownButton() {
  return (
    <Dropdown>
      <Button>Open Menu</Button>
      <Dropdown.Content>
        <Dropdown.Item>
          <a href="/profile">Profile</a>
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}`,
  "dropdown-default": `import { Dropdown } from "@/components/ui/dropdown";

export function DropdownDefault() {
  return (
    <Dropdown>
      <Dropdown.Trigger>Open menu</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Item>Option 1</Dropdown.Item>
        <Dropdown.Item>Option 2</Dropdown.Item>
        <Dropdown.Item>Option 3</Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}
`,
  "dropdown-hover": `import { Dropdown } from "@/components/ui/dropdown";

export function DropdownHover() {
  return (
    <Dropdown hover>
      <Dropdown.Trigger>Hover me</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Item>Dashboard</Dropdown.Item>
        <Dropdown.Item>Reports</Dropdown.Item>
        <Dropdown.Item>Analytics</Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}
`,
  "dropdown-positions": `import { Dropdown } from "@/components/ui/dropdown";

export function DropdownPositions() {
  return (
    <div className="flex flex-wrap gap-4 justify-center py-8">
      <Dropdown position="top">
        <Dropdown.Trigger>Top</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Item 1</Dropdown.Item>
          <Dropdown.Item>Item 2</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
      <Dropdown position="bottom">
        <Dropdown.Trigger>Bottom</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Item 1</Dropdown.Item>
          <Dropdown.Item>Item 2</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
      <Dropdown position="left">
        <Dropdown.Trigger>Left</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Item 1</Dropdown.Item>
          <Dropdown.Item>Item 2</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
      <Dropdown position="right">
        <Dropdown.Trigger>Right</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Item 1</Dropdown.Item>
          <Dropdown.Item>Item 2</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
}
`,
  "fieldset-default": `import { Fieldset } from "@/components/ui/fieldset";
import { Input } from "@/components/ui/input";

export function FieldsetDefault() {
  return (
    <Fieldset className="w-xs">
      <Fieldset.Legend>Page title</Fieldset.Legend>
      <Input placeholder="My awesome page" />
      <Fieldset.Description>You can edit page title later on from settings</Fieldset.Description>
    </Fieldset>
  );
}
`,
  "fieldset-join": `import { Fieldset } from "@/components/ui/fieldset";
import Join from "@/components/ui/join";
import { Input } from "@/components/ui/input";
import Button from "@/components/ui/button";

export function FieldsetJoin() {
  return (
    <Fieldset className="w-xs bg-base-200 border border-base-300 p-4 rounded-box">
      <Fieldset.Legend>Settings</Fieldset.Legend>
      <Join>
          <Input aria-label="Product name" className="join-item" placeholder="Product name" />
          <Button color="primary" className="join-item">
            Save
          </Button>
      </Join>
    </Fieldset>
  );
}

`,
  "fieldset-login": `import { Fieldset } from "@/components/ui/fieldset";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import Button from "@/components/ui/button";

export function FieldsetLogin() {
  return (
    <Fieldset className="w-xs bg-base-200 border border-base-300 p-4 rounded-box space-y-3">
      <Fieldset.Legend>Login</Fieldset.Legend>
      <div>
        <Label>Email</Label>
        <Input type="email" placeholder="Email" />
      </div>
      <div>
        <Label>Password</Label>
        <Input type="password" placeholder="Password" />
      </div>
      <Button color="primary" className="mt-4 w-full">Login</Button>
    </Fieldset>
  );
}
`,
  "fieldset-multiple": `import { Fieldset } from "@/components/ui/fieldset";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function FieldsetMultiple() {
  return (
    <Fieldset className="w-xs bg-base-200 border border-base-300 p-4 rounded-box space-y-3">
      <Fieldset.Legend>Page details</Fieldset.Legend>
      <div>
        <Label>Title</Label>
        <Input placeholder="My awesome page" />
      </div>
      <div>
        <Label>Slug</Label>
        <Input placeholder="my-awesome-page" />
      </div>
      <div>
        <Label>Author</Label>
        <Input placeholder="Name" />
      </div>
    </Fieldset>
  );
}
`,
  "fieldset-styled": `import { Fieldset } from "@/components/ui/fieldset";
import { Input } from "@/components/ui/input";

export function FieldsetStyled() {
  return (
    <Fieldset className="w-xs bg-base-200 border border-base-300 p-4 rounded-box">
      <Fieldset.Legend>Page title</Fieldset.Legend>
      <Input placeholder="My awesome page" />
      <Fieldset.Description>You can edit page title later on from settings</Fieldset.Description>
    </Fieldset>
  );
}
`,
  "file-input-colors": `import FileInput from "@/components/ui/file-input";

export function FileInputColors() {
  return (
    <div className="flex flex-col gap-3">
      <FileInput color="neutral" />
      <FileInput color="primary" />
      <FileInput color="secondary" />
      <FileInput color="accent" />
      <FileInput color="info" />
      <FileInput color="success" />
      <FileInput color="warning" />
      <FileInput color="error" />
    </div>
  );
}
`,
  "file-input-default": `import FileInput from "@/components/ui/file-input";

export function FileInputDefault() {
  return <FileInput />;
}
`,
  "file-input-disabled": `import FileInput from "@/components/ui/file-input";

export function FileInputDisabled() {
  return <FileInput disabled />;
}
`,
  "file-input-fieldset": `import FileInput from "@/components/ui/file-input";

export function FileInputFieldset() {
  return (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-80">
      <legend className="fieldset-legend">Upload file</legend>
      <FileInput color="primary" />
      <p className="label text-base-content/60 text-sm mt-1">Max file size: 10MB</p>
    </fieldset>
  );
}
`,
  "file-input-ghost": `import FileInput from "@/components/ui/file-input";

export function FileInputGhost() {
  return <FileInput variant="ghost" />;
}
`,
  "file-input-sizes": `import FileInput from "@/components/ui/file-input";

export function FileInputSizes() {
  return (
    <div className="flex flex-col gap-3">
      <FileInput size="xs" />
      <FileInput size="sm" />
      <FileInput size="md" />
      <FileInput size="lg" />
      <FileInput size="xl" />
    </div>
  );
}
`,
  "filter-checkbox": `import { Filter } from "@/components/ui/filter";

export function FilterCheckbox() {
  return (
    <Filter name="tags" asForm={false}>
      <Filter.Item type="checkbox" label="TypeScript" color="primary" defaultChecked />
      <Filter.Item type="checkbox" label="React"      color="primary" defaultChecked />
      <Filter.Item type="checkbox" label="Node.js"    color="primary" />
      <Filter.Item type="checkbox" label="Docker"     color="primary" />
    </Filter>
  );
}
`,
  "filter-colors": `import { Filter } from "@/components/ui/filter";

export function FilterColors() {
  return (
    <Filter name="category">
      <Filter.Reset />
      <Filter.Item label="Primary"   color="primary"   defaultChecked />
      <Filter.Item label="Secondary" color="secondary" />
      <Filter.Item label="Accent"    color="accent"    />
      <Filter.Item label="Info"      color="info"      />
      <Filter.Item label="Success"   color="success"   />
      <Filter.Item label="Warning"   color="warning"   />
      <Filter.Item label="Error"     color="error"     />
    </Filter>
  );
}
`,
  "filter-default": `import { Filter } from "@/components/ui/filter";

export function FilterDefault() {
  return (
    <Filter name="framework">
      <Filter.Reset />
      <Filter.Item label="React" defaultChecked />
      <Filter.Item label="Vue" />
      <Filter.Item label="Svelte" />
      <Filter.Item label="Angular" />
    </Filter>
  );
}
`,
  "filter-sizes": `import { Filter } from "@/components/ui/filter";

export function FilterSizes() {
  return (
    <div className="flex flex-col gap-3">
      <Filter name="size-xs">
        <Filter.Reset size="xs" />
        <Filter.Item label="XS-A" size="xs" defaultChecked />
        <Filter.Item label="XS-B" size="xs" />
      </Filter>
      <Filter name="size-sm">
        <Filter.Reset size="sm" />
        <Filter.Item label="SM-A" size="sm" defaultChecked />
        <Filter.Item label="SM-B" size="sm" />
      </Filter>
      <Filter name="size-md">
        <Filter.Reset size="md" />
        <Filter.Item label="MD-A" size="md" defaultChecked />
        <Filter.Item label="MD-B" size="md" />
      </Filter>
      <Filter name="size-lg">
        <Filter.Reset size="lg" />
        <Filter.Item label="LG-A" size="lg" defaultChecked />
        <Filter.Item label="LG-B" size="lg" />
      </Filter>
    </div>
  );
}
`,
  "input-colors": `import { Input } from "@/components/ui/input";

export function InputColors() {
  return (
    <div className="flex flex-col gap-3">
      <Input color="neutral"   placeholder="Neutral" />
      <Input color="primary"   placeholder="Primary" />
      <Input color="secondary" placeholder="Secondary" />
      <Input color="accent"    placeholder="Accent" />
      <Input color="info"      placeholder="Info" />
      <Input color="success"   placeholder="Success" />
      <Input color="warning"   placeholder="Warning" />
      <Input color="error"     placeholder="Error" />
    </div>
  );
}
`,
  "input-default": `import { Input } from "@/components/ui/input";

export function InputDefault() {
  return <Input type="text" placeholder="Type here..." />;
}
`,
  "input-disabled": `import { Input } from "@/components/ui/input";

export function InputDisabled() {
  return (
    <div className="flex flex-col gap-3 w-72">
      <Input disabled placeholder="Disabled input" />
      <Input disabled value="Read-only value" readOnly />
    </div>
  );
}
`,
  "input-fieldset": `import { Input } from "@/components/ui/input";
import { Fieldset } from "@/components/ui/fieldset";

export function InputFieldset() {
  return (
    <Fieldset>
      <Fieldset.Legend>Email address</Fieldset.Legend>
      <Input type="email" placeholder="user@example.com" />
      <Fieldset.Description>We'll never share your email.</Fieldset.Description>
    </Fieldset>
  );
}
`,
  "input-floating-label": `import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function InputFloatingLabel() {
  return (
    <div className="flex flex-col gap-4 w-72">
      <Label.FloatingLabel label="Your name">
        <Input type="text" className="input input-md w-full" placeholder=" " />
      </Label.FloatingLabel>
      <Label.FloatingLabel label="Email address">
        <Input type="email" className="input input-md w-full" placeholder=" " />
      </Label.FloatingLabel>
    </div>
  );
}
`,
  "input-ghost": `import { Input } from "@/components/ui/input";

export function InputGhost() {
  return <Input ghost placeholder="Ghost input..." />;
}
`,
  "input-sizes": `import { Input } from "@/components/ui/input";

export function InputSizes() {
  return (
    <div className="flex flex-col gap-3">
      <Input size="xs" placeholder="Extra small" />
      <Input size="sm" placeholder="Small" />
      <Input size="md" placeholder="Medium" />
      <Input size="lg" placeholder="Large" />
      <Input size="xl" placeholder="Extra large" />
    </div>
  );
}
`,
  "input-wrapper": `import { Label } from "@/components/ui/label";

export function InputWrapper() {
  return (
    <div className="flex flex-col gap-3 w-72">
      <Label.InputField className="input-primary">
        <Label.Prefix>https://</Label.Prefix>
        <input type="text" className="grow" placeholder="domain.com" />
      </Label.InputField>
      <Label.InputField>
        <Label.Prefix>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4">
            <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
            <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
          </svg>
        </Label.Prefix>
        <input type="email" className="grow" placeholder="Email" />
      </Label.InputField>
    </div>
  );
}
`,
  "label-floating-sizes": `import { Label } from "@/components/ui/label";

export function LabelFloatingSizes() {
  return (
    <div className="space-y-4 w-xs">
      <Label.FloatingLabel label="Extra Small">
        <input type="text" placeholder="Extra Small" className="input input-xs" />
      </Label.FloatingLabel>
      <Label.FloatingLabel label="Small">
        <input type="text" placeholder="Small" className="input input-sm" />
      </Label.FloatingLabel>
      <Label.FloatingLabel label="Medium">
        <input type="text" placeholder="Medium" className="input input-md" />
      </Label.FloatingLabel>
      <Label.FloatingLabel label="Large">
        <input type="text" placeholder="Large" className="input input-lg" />
      </Label.FloatingLabel>
      <Label.FloatingLabel label="Extra Large">
        <input type="text" placeholder="Extra Large" className="input input-xl" />
      </Label.FloatingLabel>
    </div>
  );
}
`,
  "label-floating": `import { Label } from "@/components/ui/label";

export function LabelFloating() {
  return (
    <Label.FloatingLabel label="Your Email" className="w-full max-w-xs">
      <input type="email" placeholder="mail@site.com" className="input input-md" />
    </Label.FloatingLabel>
  );
}
`,
  "label-input-both": `import { Label } from "@/components/ui/label";

export function LabelInputBoth() {
  return (
    <Label.InputField>
      <Label.Prefix>$</Label.Prefix>
      <input type="number" placeholder="0.00" />
      <Label.Suffix>USD</Label.Suffix>
    </Label.InputField>
  );
}
`,
  "label-input-prefix": `import { Label } from "@/components/ui/label";

export function LabelInputPrefix() {
  return (
    <Label.InputField>
      <Label.Prefix>https://</Label.Prefix>
      <input type="text" placeholder="URL" />
    </Label.InputField>
  );
}
`,
  "label-input-suffix": `import { Label } from "@/components/ui/label";

export function LabelInputSuffix() {
  return (
    <Label.InputField>
      <input type="text" placeholder="domain name" />
      <Label.Suffix>.com</Label.Suffix>
    </Label.InputField>
  );
}
`,
  "label-plain": `import { Label } from "@/components/ui/label";

export function LabelPlain() {
  return (
    <div className="space-y-1">
      <Label htmlFor="username">Username</Label>
      <input id="username" type="text" placeholder="john_doe" className="input" />
    </div>
  );
}
`,
  "label-select": `import { Label } from "@/components/ui/label";

export function LabelSelect() {
  return (
    <Label.SelectField label="Type">
      <select>
        <option>Personal</option>
        <option>Business</option>
      </select>
    </Label.SelectField>
  );
}
`,
  "radio-colors": `import { Radio } from "@/components/ui/radio";

export function RadioColors() {
  return (
    <div className="flex flex-wrap gap-2">
      <Radio name="radio-neutral"   color="neutral"   defaultChecked />
      <Radio name="radio-primary"   color="primary"   defaultChecked />
      <Radio name="radio-secondary" color="secondary" defaultChecked />
      <Radio name="radio-accent"    color="accent"    defaultChecked />
      <Radio name="radio-success"   color="success"   defaultChecked />
      <Radio name="radio-warning"   color="warning"   defaultChecked />
      <Radio name="radio-info"      color="info"      defaultChecked />
      <Radio name="radio-error"     color="error"     defaultChecked />
    </div>
  );
}
`,
  "radio-default": `import { Radio } from "@/components/ui/radio";

export function RadioDefault() {
  return (
    <div className="flex gap-2">
      <Radio name="radio-default" defaultChecked />
      <Radio name="radio-default" />
    </div>
  );
}
`,
  "radio-disabled": `import { Radio } from "@/components/ui/radio";

export function RadioDisabled() {
  return (
    <div className="flex gap-2">
      <Radio name="radio-disabled" defaultChecked disabled />
      <Radio name="radio-disabled" disabled />
    </div>
  );
}
`,
  "radio-sizes": `import { Radio } from "@/components/ui/radio";

export function RadioSizes() {
  return (
    <div className="flex items-center gap-2">
      <Radio name="radio-xs" size="xs" defaultChecked />
      <Radio name="radio-sm" size="sm" defaultChecked />
      <Radio name="radio-md" size="md" defaultChecked />
      <Radio name="radio-lg" size="lg" defaultChecked />
      <Radio name="radio-xl" size="xl" defaultChecked />
    </div>
  );
}
`,
  "range-colors": `import Range from "@/components/ui/range";

export function RangeColors() {
  return (
    <div className="flex flex-col gap-4">
      <Range color="neutral"   defaultValue={60} />
      <Range color="primary"   defaultValue={60} />
      <Range color="secondary" defaultValue={60} />
      <Range color="accent"    defaultValue={60} />
      <Range color="info"      defaultValue={60} />
      <Range color="success"   defaultValue={60} />
      <Range color="warning"   defaultValue={60} />
      <Range color="error"     defaultValue={60} />
    </div>
  );
}
`,
  "range-controlled": `"use client";

import * as React from "react";
import Range from "@/components/ui/range";

export function RangeControlled() {
  const [value, setValue] = React.useState(50);

  return (
    <div className="flex flex-col gap-3 w-full max-w-xs">
      <Range
        color="primary"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
      />
      <p className="text-sm text-base-content/60 text-center">
        Value: <strong>{value}</strong>
      </p>
    </div>
  );
}
`,
  "range-default": `import Range from "@/components/ui/range";

export function RangeDefault() {
  return <Range defaultValue={40} min={0} max={100} />;
}
`,
  "range-sizes": `import Range from "@/components/ui/range";

export function RangeSizes() {
  return (
    <div className="flex flex-col gap-4">
      <Range size="xs" defaultValue={40} />
      <Range size="sm" defaultValue={40} />
      <Range size="md" defaultValue={40} />
      <Range size="lg" defaultValue={40} />
      <Range size="xl" defaultValue={40} />
    </div>
  );
}
`,
  "range-steps": `import Range from "@/components/ui/range";

export function RangeSteps() {
  return (
    <div className="flex flex-col gap-2 w-full max-w-xs">
      <Range color="primary" min={0} max={100} step={25} defaultValue={50} />
      <div className="flex justify-between text-xs text-base-content/60 px-1">
        <span>0</span>
        <span>25</span>
        <span>50</span>
        <span>75</span>
        <span>100</span>
      </div>
    </div>
  );
}
`,
  "rating-colors": `import { Rating } from "@/components/ui/rating";

const COLOR_DEMOS = [
  { color: "bg-orange-400", label: "Orange" },
  { color: "bg-green-500",  label: "Green"  },
  { color: "bg-red-400",    label: "Red"    },
  { color: "bg-blue-400",   label: "Blue"   },
  { color: "bg-purple-400", label: "Purple" },
];

export function RatingColors() {
  return (
    <div className="flex flex-col gap-3">
      {COLOR_DEMOS.map(({ color, label }, i) => (
        <div key={color} className="flex items-center gap-4">
          <span className="w-16 text-sm text-base-content/60">{label}</span>
          <Rating name={\`rating-color-\${i}\`} defaultValue={3}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Rating.Item
                key={n}
                itemIndex={n}
                mask="mask-star-2"
                color={color}
                aria-label={\`\${n} star\`}
              />
            ))}
          </Rating>
        </div>
      ))}
    </div>
  );
}
`,
  "rating-controlled": `"use client";

import * as React from "react";
import { Rating } from "@/components/ui/rating";

export function RatingControlled() {
  const [value, setValue] = React.useState<number>(3);

  return (
    <div className="flex flex-col gap-4">
      <Rating
        name="rating-controlled"
        value={value}
        onValueChange={setValue}
        size="lg"
      >
        <Rating.Hidden onClick={() => setValue(0)} />
        {[1, 2, 3, 4, 5].map((n) => (
          <Rating.Item
            key={n}
            itemIndex={n}
            mask="mask-star-2"
            color="bg-orange-400"
            aria-label={\`\${n} star\`}
          />
        ))}
      </Rating>
      <p className="text-sm text-base-content/60">
        Selected: <strong>{value > 0 ? \`\${value} / 5\` : "none (cleared)"}</strong>
      </p>
    </div>
  );
}
`,
  "rating-default": `import { Rating } from "@/components/ui/rating";

export function RatingDefault() {
  return (
    <Rating name="rating-default" defaultValue={2}>
      <Rating.Item itemIndex={1} aria-label="1 star" />
      <Rating.Item itemIndex={2} aria-label="2 stars" />
      <Rating.Item itemIndex={3} aria-label="3 stars" />
      <Rating.Item itemIndex={4} aria-label="4 stars" />
      <Rating.Item itemIndex={5} aria-label="5 stars" />
    </Rating>
  );
}
`,
  "rating-half": `import * as React from "react";
import { Rating } from "@/components/ui/rating";

export function RatingHalf() {
  return (
    <Rating name="rating-half-demo" defaultValue={3} size="lg" half>
      <Rating.Hidden />
      {Array.from({ length: 5 }, (_, star) => (
        <React.Fragment key={star}>
          <Rating.Item
            itemIndex={star * 2 + 1}
            mask="mask-star-2"
            color="bg-green-500"
            halfSide="first"
            aria-label={\`\${star + 0.5} stars\`}
          />
          <Rating.Item
            itemIndex={star * 2 + 2}
            mask="mask-star-2"
            color="bg-green-500"
            halfSide="second"
            aria-label={\`\${star + 1} stars\`}
          />
        </React.Fragment>
      ))}
    </Rating>
  );
}
`,
  "rating-hidden": `import { Rating } from "@/components/ui/rating";

export function RatingHidden() {
  return (
    <Rating name="rating-hidden-demo" defaultValue={2} size="lg">
      <Rating.Hidden />
      {[1, 2, 3, 4, 5].map((n) => (
        <Rating.Item
          key={n}
          itemIndex={n}
          mask="mask-star-2"
          aria-label={\`\${n} star\`}
        />
      ))}
    </Rating>
  );
}
`,
  "rating-masks": `import {
  Rating,
  type RatingMask,
} from "@/components/ui/rating";

const MASK_DEMOS: { mask: RatingMask; color: string; label: string }[] = [
  { mask: "mask-star", color: "bg-yellow-400", label: "Star" },
  { mask: "mask-star-2", color: "bg-orange-400", label: "Star 2" },
  { mask: "mask-heart", color: "bg-red-400", label: "Heart" },
];

export function RatingMasks() {
  return (
    <div className="flex flex-col gap-4">
      {MASK_DEMOS.map(({ mask, color, label }, i) => (
        <div key={mask} className="flex items-center gap-4">
          <span className="w-16 text-sm text-base-content/60">{label}</span>
          <Rating name={\`rating-mask-\${i}\`} defaultValue={2} size="lg">
            {[1, 2, 3, 4, 5].map((n) => (
              <Rating.Item
                key={n}
                itemIndex={n}
                mask={mask}
                color={color}
                aria-label={\`\${n} star\`}
              />
            ))}
          </Rating>
        </div>
      ))}
    </div>
  );
}
`,
  "rating-readonly": `import { Rating } from "@/components/ui/rating";

export function RatingReadonly() {
  return (
    <Rating name="rating-readonly" value={3} readOnly size="lg">
      {[1, 2, 3, 4, 5].map((n) => (
        <Rating.Item
          key={n}
          itemIndex={n}
          mask="mask-star-2"
          color="bg-orange-400"
          aria-label={\`\${n} star\`}
        />
      ))}
    </Rating>
  );
}
`,
  "rating-sizes": `import { Rating } from "@/components/ui/rating";

export function RatingSizes() {
  return (
    <div className="flex flex-col items-center gap-3">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Rating key={size} name={\`rating-size-\${size}\`} defaultValue={2} size={size}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Rating.Item key={n} itemIndex={n} aria-label={\`\${n} star\`} />
          ))}
        </Rating>
      ))}
    </div>
  );
}
`,
  "select-colors": `import Select from "@/components/ui/select";

export function SelectColors() {
  return (
    <div className="flex flex-col gap-3 items-start">
      <Select color="neutral" defaultValue="neutral">
        <option disabled value="neutral">Neutral</option>
        <option>North America</option>
        <option>EU West</option>
      </Select>
      <Select color="primary" defaultValue="primary">
        <option disabled value="primary">Primary</option>
        <option>VSCode</option>
        <option>VSCode fork</option>
      </Select>
      <Select color="secondary" defaultValue="secondary">
        <option disabled value="secondary">Secondary</option>
        <option>Zig</option>
        <option>Rust</option>
      </Select>
      <Select color="accent" defaultValue="accent">
        <option disabled value="accent">Accent</option>
        <option>Light mode</option>
        <option>Dark mode</option>
      </Select>
      <Select color="info" defaultValue="info">
        <option disabled value="info">Info</option>
        <option>React</option>
        <option>Vue</option>
      </Select>
      <Select color="success" defaultValue="success">
        <option disabled value="success">Success</option>
        <option>Bun</option>
        <option>npm</option>
      </Select>
      <Select color="warning" defaultValue="warning">
        <option disabled value="warning">Warning</option>
        <option>Windows</option>
        <option>MacOS</option>
      </Select>
      <Select color="error" defaultValue="error">
        <option disabled value="error">Error</option>
        <option>GPT-4</option>
        <option>Claude</option>
      </Select>
    </div>
  );
}
`,
  "select-controlled": `"use client";

import * as React from "react";
import Select from "@/components/ui/select";

export function SelectControlled() {
  const [value, setValue] = React.useState("React");

  return (
    <div className="flex flex-col gap-4">
      <Select
        value={value}
        onChange={(e) => setValue(e.target.value)}
        color="primary"
      >
        <option>React</option>
        <option>Vue</option>
        <option>Svelte</option>
        <option>Angular</option>
      </Select>
      <p className="text-sm text-base-content/60">
        Selected: <strong>{value}</strong>
      </p>
    </div>
  );
}
`,
  "select-default": `import Select from "@/components/ui/select";

export function SelectDefault() {
  return (
    <Select defaultValue="Pick a color">
      <option disabled value="Pick a color">Pick a color</option>
      <option>Crimson</option>
      <option>Amber</option>
      <option>Velvet</option>
    </Select>
  );
}
`,
  "select-disabled": `import Select from "@/components/ui/select";

export function SelectDisabled() {
  return (
    <Select disabled defaultValue="disabled">
      <option value="disabled">You can't touch this</option>
    </Select>
  );
}
`,
  "select-fieldset": `import Select from "@/components/ui/select";

export function SelectFieldset() {
  return (
    <fieldset className="fieldset w-xs">
      <legend className="fieldset-legend">Browsers</legend>
      <Select defaultValue="Pick a browser">
        <option disabled value="Pick a browser">Pick a browser</option>
        <option>Chrome</option>
        <option>Firefox</option>
        <option>Safari</option>
      </Select>
      <span className="label">Optional</span>
    </fieldset>
  );
}
`,
  "select-ghost": `import Select from "@/components/ui/select";

export function SelectGhost() {
  return (
    <Select ghost defaultValue="Pick a font">
      <option disabled value="Pick a font">Pick a font</option>
      <option>Inter</option>
      <option>Poppins</option>
      <option>Raleway</option>
    </Select>
  );
}
`,
  "select-native": `import Select from "@/components/ui/select";

export function SelectNative() {
  return (
    <Select className="appearance-none" defaultValue="Pick a color">
      <option disabled value="Pick a color">Pick a color</option>
      <option>Crimson</option>
      <option>Amber</option>
      <option>Velvet</option>
    </Select>
  );
}
`,
  "select-sizes": `import Select from "@/components/ui/select";

export function SelectSizes() {
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <Select size="xs" defaultValue="xs">
        <option disabled value="xs">Extra Small</option>
        <option>Apple</option>
        <option>Orange</option>
      </Select>
      <Select size="sm" defaultValue="sm">
        <option disabled value="sm">Small</option>
        <option>Apple</option>
        <option>Orange</option>
      </Select>
      <Select size="md" defaultValue="md">
        <option disabled value="md">Medium</option>
        <option>Apple</option>
        <option>Orange</option>
      </Select>
      <Select size="lg" defaultValue="lg">
        <option disabled value="lg">Large</option>
        <option>Apple</option>
        <option>Orange</option>
      </Select>
      <Select size="xl" defaultValue="xl">
        <option disabled value="xl">Extra Large</option>
        <option>Apple</option>
        <option>Orange</option>
      </Select>
    </div>
  );
}
`,
  "textarea-colors": `import Textarea from "@/components/ui/textarea";

export function TextareaColors() {
  return (
    <div className="space-y-3">
      <Textarea color="neutral" placeholder="Neutral" className="w-full" />
      <Textarea color="primary" placeholder="Primary" className="w-full" />
      <Textarea color="secondary" placeholder="Secondary" className="w-full" />
      <Textarea color="accent" placeholder="Accent" className="w-full" />
      <Textarea color="info" placeholder="Info" className="w-full" />
      <Textarea color="success" placeholder="Success" className="w-full" />
      <Textarea color="warning" placeholder="Warning" className="w-full" />
      <Textarea color="error" placeholder="Error" className="w-full" />
    </div>
  );
}
`,
  "textarea-default": `import Textarea from "@/components/ui/textarea";

export function TextareaDefault() {
  return (
    <Textarea
      placeholder="Your message here"
      className="w-full"
    />
  );
}
`,
  "textarea-disabled": `import Textarea from "@/components/ui/textarea";

export function TextareaDisabled() {
  return (
    <Textarea
      disabled
      placeholder="This textarea is disabled"
      value="Disabled content"
      className="w-full"
    />
  );
}
`,
  "textarea-form": `import Textarea from "@/components/ui/textarea";
import Button from "@/components/ui/button";

export function TextareaForm() {
  return (
    <fieldset className="space-y-3">
      <legend className="text-lg font-semibold">Leave us a message</legend>
      <label className="block">
        <span className="text-sm font-medium mb-1 block">Your message</span>
        <Textarea color="primary" placeholder="Tell us what you think..." className="w-full" />
      </label>
      <Button color="primary">Send</Button>
    </fieldset>
  );
}
`,
  "textarea-ghost": `import Textarea from "@/components/ui/textarea";

export function TextareaGhost() {
  return (
    <Textarea
      variant="ghost"
      placeholder="Ghost style textarea"
      className="w-full"
    />
  );
}
`,
  "textarea-sizes": `import Textarea from "@/components/ui/textarea";

export function TextareaSizes() {
  return (
    <div className="space-y-3">
      <Textarea size="xs" placeholder="Extra small" className="w-full" />
      <Textarea size="sm" placeholder="Small" className="w-full" />
      <Textarea size="md" placeholder="Medium" className="w-full" />
      <Textarea size="lg" placeholder="Large" className="w-full" />
      <Textarea size="xl" placeholder="Extra large" className="w-full" />
    </div>
  );
}
`,
  "toggle-colors": `import Toggle from "@/components/ui/toggle";

export function ToggleColors() {
  return (
    <div className="flex flex-wrap gap-3">
      <Toggle color="neutral"   defaultChecked />
      <Toggle color="primary"   defaultChecked />
      <Toggle color="secondary" defaultChecked />
      <Toggle color="accent"    defaultChecked />
      <Toggle color="info"      defaultChecked />
      <Toggle color="success"   defaultChecked />
      <Toggle color="warning"   defaultChecked />
      <Toggle color="error"     defaultChecked />
    </div>
  );
}
`,
  "toggle-controlled": `"use client";

import * as React from "react";
import Toggle from "@/components/ui/toggle";
import { Label } from "@/components/ui/label";

export function ToggleControlled() {
  const [checked, setChecked] = React.useState(false);

  return (
    <div className="flex flex-col gap-4">
      <Label className="flex items-center gap-3">
        <Toggle
          color="primary"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        <span className="text-sm">{checked ? "Enabled" : "Disabled"}</span>
      </Label>
      <p className="text-sm text-base-content/60">
        State: <strong>{checked ? "on" : "off"}</strong>
      </p>
    </div>
  );
}
`,
  "toggle-custom-colors": `import Toggle from "@/components/ui/toggle";

export function ToggleCustomColors() {
  return (
    <Toggle
      defaultChecked
      className="border-indigo-600 bg-indigo-500 checked:bg-orange-400 checked:text-orange-800 checked:border-orange-500"
    />
  );
}
`,
  "toggle-default": `import Toggle from "@/components/ui/toggle";

export function ToggleDefault() {
  return <Toggle defaultChecked />;
}
`,
  "toggle-disabled": `import Toggle from "@/components/ui/toggle";

export function ToggleDisabled() {
  return (
    <div className="flex items-center gap-4">
      <Toggle disabled />
      <Toggle disabled defaultChecked />
    </div>
  );
}
`,
  "toggle-fieldset": `import Toggle from "@/components/ui/toggle";
import {Label} from "@/components/ui/label";

export function ToggleFieldset() {
  return (
    <fieldset className="fieldset p-4 bg-base-100 border border-base-300 rounded-box w-64">
      <legend className="fieldset-legend">Login options</legend>
      <Label className="flex items-center gap-2">
        <Toggle defaultChecked />
        Remember me
      </Label>
    </fieldset>
  );
}
`,
  "toggle-icons": `import Toggle from "@/components/ui/toggle";

const CheckIcon = () => (
  <svg aria-label="enabled" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="4" fill="none" stroke="currentColor">
      <path d="M20 6 9 17l-5-5" />
    </g>
  </svg>
);

const XIcon = () => (
  <svg aria-label="disabled" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export function ToggleIcons() {
  return (
    <label className="toggle text-base-content">
      <input type="checkbox" />
      <CheckIcon />
      <XIcon />
    </label>
  );
}
`,
  "toggle-indeterminate": `"use client";

import * as React from "react";
import Toggle from "@/components/ui/toggle";

export function ToggleIndeterminate() {
  const ref = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = true;
  }, []);

  return <Toggle ref={ref} onClick={(e) => e.preventDefault()} />;
}
`,
  "toggle-sizes": `import Toggle from "@/components/ui/toggle";

export function ToggleSizes() {
  return (
    <div className="flex items-center gap-4">
      <Toggle size="xs" defaultChecked />
      <Toggle size="sm" defaultChecked />
      <Toggle size="md" defaultChecked />
      <Toggle size="lg" defaultChecked />
      <Toggle size="xl" defaultChecked />
    </div>
  );
}
`,
  "divider-colors": `import Divider from "@/components/ui/divider";

export function DividerColors() {
  return (
    <div className="flex flex-col w-full max-w-sm gap-4">
      <Divider>Default</Divider>
      <Divider color="neutral">Neutral</Divider>
      <Divider color="primary">Primary</Divider>
      <Divider color="secondary">Secondary</Divider>
      <Divider color="accent">Accent</Divider>
      <Divider color="success">Success</Divider>
      <Divider color="warning">Warning</Divider>
      <Divider color="info">Info</Divider>
      <Divider color="error">Error</Divider>
    </div>
  );
}
`,
  "divider-default": `import Divider from "@/components/ui/divider";

export function DividerDefault() {
  return (
    <div className="flex flex-col w-full max-w-sm">
      <div className="grid h-20 card bg-base-300 rounded-box place-items-center">
        Content
      </div>
      <Divider>OR</Divider>
      <div className="grid h-20 card bg-base-300 rounded-box place-items-center">
        Content
      </div>
    </div>
  );
}
`,
  "divider-horizontal": `import Divider from "@/components/ui/divider";

export function DividerHorizontal() {
  return (
    <div className="flex w-full max-w-sm">
      <div className="grid h-20 grow card bg-base-300 rounded-box place-items-center">
        Content
      </div>
      <Divider direction="horizontal">OR</Divider>
      <div className="grid h-20 grow card bg-base-300 rounded-box place-items-center">
        Content
      </div>
    </div>
  );
}
`,
  "divider-placements": `import Divider from "@/components/ui/divider";

export function DividerPlacements() {
  return (
    <div className="flex flex-col w-full max-w-sm gap-4">
      <Divider placement="start">Start</Divider>
      <Divider placement="center">Center</Divider>
      <Divider placement="end">End</Divider>
    </div>
  );
}
`,
  "divider-responsive": `import Divider from "@/components/ui/divider";

export function DividerResponsive() {
  return (
    <div className="flex flex-col lg:flex-row w-full max-w-2xl gap-4 lg:gap-0">
      <div className="grid grow h-32 card bg-base-300 rounded-box place-items-center">
        Content
      </div>
      <Divider direction="vertical" className="lg:!divider-horizontal">
        OR
      </Divider>
      <div className="grid grow h-32 card bg-base-300 rounded-box place-items-center">
        Content
      </div>
    </div>
  );
}
`,
  "drawer-default": `"use client";
import { Drawer, useDrawer } from "@/components/ui/drawer";

export function DrawerDefault() {
  const drawer = useDrawer();

  return (
    <Drawer
      open={drawer.open}
      onOpen={drawer.openDrawer}
      onClose={drawer.close}
      onToggle={drawer.toggle}
    >
      <Drawer.Content>
        <button className="btn btn-primary" onClick={drawer.openDrawer}>
          Open drawer
        </button>
      </Drawer.Content>

      <Drawer.Side>
        <ul className="menu bg-base-200 min-h-full w-80 p-4">
          <li><a>Home</a></li>
          <li><a>Profile</a></li>
          <li><a>Settings</a></li>
        </ul>
      </Drawer.Side>
    </Drawer>
  );
}
`,
  "drawer-navbar": `"use client";
import { Drawer, useDrawer } from "@/components/ui/drawer";

const HamburgerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-5 h-5 stroke-current">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export function DrawerNavbar() {
  const drawer = useDrawer();

  return (
    <div className="w-full max-w-2xl rounded-box overflow-hidden border border-base-300">
      <Drawer
        open={drawer.open}
        onOpen={drawer.openDrawer}
        onClose={drawer.close}
        onToggle={drawer.toggle}
      >
        <Drawer.Content className="flex flex-col">
          <div className="navbar bg-base-300 w-full">
            <div className="flex-none">
              <button className="btn btn-square btn-ghost" onClick={drawer.openDrawer}>
                <HamburgerIcon />
              </button>
            </div>
            <div className="mx-2 flex-1 px-2 font-bold text-lg">daisyUI</div>
          </div>

          <div className="p-8 bg-base-100 text-center text-base-content/50">
            Page content
          </div>
        </Drawer.Content>

        <Drawer.Side>
          <ul className="menu bg-base-200 min-h-full w-80 p-4">
            <li><a>Homepage</a></li>
            <li><a>Portfolio</a></li>
            <li><a>About</a></li>
          </ul>
        </Drawer.Side>
      </Drawer>
    </div>
  );
}
`,
  "drawer-right": `"use client";
import { Drawer, useDrawer } from "@/components/ui/drawer";

export function DrawerRight() {
  const drawer = useDrawer();

  return (
    <Drawer
      open={drawer.open}
      onOpen={drawer.openDrawer}
      onClose={drawer.close}
      onToggle={drawer.toggle}
      end
    >
      <Drawer.Content>
        <button className="btn" onClick={drawer.openDrawer}>
          Open right drawer
        </button>
      </Drawer.Content>

      <Drawer.Side>
        <ul className="menu bg-base-200 min-h-full w-80 p-4">
          <li><a>Account</a></li>
          <li><a>Privacy</a></li>
          <li><a>Notifications</a></li>
        </ul>
      </Drawer.Side>
    </Drawer>
  );
}
`,
  "footer-centered": `import { Footer } from "@/components/ui/footer";

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

export function FooterCentered() {
  return (
    <Footer center horizontal className="bg-primary text-primary-content p-10 rounded-box">
      <Footer.Aside>
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-full bg-primary-content/20" />
          <span className="text-xl font-bold">Acme</span>
        </div>
        <p className="font-medium">Building the future, one commit at a time.</p>
        <p className="text-sm text-primary-content/60">
          © {new Date().getFullYear()} Acme Inc. All rights reserved.
        </p>
      </Footer.Aside>
      <Footer.Nav>
        <div className="flex gap-4">
          <a className="hover:text-primary-content/60 transition-colors"><TwitterIcon /></a>
          <a className="hover:text-primary-content/60 transition-colors"><GithubIcon /></a>
        </div>
      </Footer.Nav>
    </Footer>
  );
}
`,
  "footer-copyright": `import { Footer } from "@/components/ui/footer";

export function FooterCopyright() {
  return (
    <Footer center className="bg-base-300 text-base-content p-4 rounded-box">
      <Footer.Aside>
        <p className="text-sm text-base-content/60">
          © {new Date().getFullYear()} Acme Inc. All rights reserved.
        </p>
      </Footer.Aside>
    </Footer>
  );
}
`,
  "footer-default": `import { Footer } from "@/components/ui/footer";

export function FooterDefault() {
  return (
    <Footer className="sm:footer-horizontal bg-base-200 text-base-content p-10 rounded-box">
      <Footer.Nav>
        <Footer.Title>Product</Footer.Title>
        <a className="link link-hover">Features</a>
        <a className="link link-hover">Pricing</a>
        <a className="link link-hover">Changelog</a>
        <a className="link link-hover">Roadmap</a>
      </Footer.Nav>
      <Footer.Nav>
        <Footer.Title>Company</Footer.Title>
        <a className="link link-hover">About</a>
        <a className="link link-hover">Blog</a>
        <a className="link link-hover">Careers</a>
        <a className="link link-hover">Press</a>
      </Footer.Nav>
      <Footer.Nav>
        <Footer.Title>Legal</Footer.Title>
        <a className="link link-hover">Terms</a>
        <a className="link link-hover">Privacy</a>
        <a className="link link-hover">Cookies</a>
      </Footer.Nav>
    </Footer>
  );
}
`,
  "footer-two-row": `import { Footer } from "@/components/ui/footer";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
  </svg>
);

export function FooterTwoRow() {
  return (
    <div className="w-full rounded-box overflow-hidden">
      <Footer className="sm:footer-horizontal bg-base-200 text-base-content p-10">
        <Footer.Nav>
          <Footer.Title>Product</Footer.Title>
          <a className="link link-hover">Features</a>
          <a className="link link-hover">Pricing</a>
          <a className="link link-hover">Changelog</a>
          <a className="link link-hover">Roadmap</a>
        </Footer.Nav>
        <Footer.Nav>
          <Footer.Title>Company</Footer.Title>
          <a className="link link-hover">About</a>
          <a className="link link-hover">Blog</a>
          <a className="link link-hover">Careers</a>
          <a className="link link-hover">Press</a>
        </Footer.Nav>
        <Footer.Nav>
          <Footer.Title>Legal</Footer.Title>
          <a className="link link-hover">Terms</a>
          <a className="link link-hover">Privacy</a>
          <a className="link link-hover">Cookies</a>
        </Footer.Nav>
      </Footer>
      <Footer className="bg-base-200 text-base-content border-t border-base-300 px-10 py-4">
        <Footer.Aside className="grid-flow-col items-center">
          <div className="size-6 rounded-full bg-base-content/20" />
          <p className="text-sm text-base-content/60">
            © {new Date().getFullYear()} Acme Inc. All rights reserved.
          </p>
        </Footer.Aside>
        <Footer.Nav className="md:place-self-center md:justify-self-end">
          <div className="flex gap-4">
            <a className="hover:text-base-content/60 transition-colors"><TwitterIcon /></a>
            <a className="hover:text-base-content/60 transition-colors"><GithubIcon /></a>
          </div>
        </Footer.Nav>
      </Footer>
    </div>
  );
}
`,
  "footer-with-logo": `import { Footer } from "@/components/ui/footer";

export function FooterWithLogo() {
  return (
    <Footer className="sm:footer-horizontal bg-base-200 text-base-content p-10 rounded-box">
      <Footer.Aside>
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-full bg-primary" />
          <span className="text-lg font-bold">Acme</span>
        </div>
        <p className="text-sm text-base-content/60 max-w-xs">
          Building tools that help teams ship faster since 2018.
        </p>
      </Footer.Aside>
      <Footer.Nav>
        <Footer.Title>Product</Footer.Title>
        <a className="link link-hover">Features</a>
        <a className="link link-hover">Pricing</a>
        <a className="link link-hover">Docs</a>
      </Footer.Nav>
      <Footer.Nav>
        <Footer.Title>Company</Footer.Title>
        <a className="link link-hover">About</a>
        <a className="link link-hover">Blog</a>
        <a className="link link-hover">Careers</a>
      </Footer.Nav>
    </Footer>
  );
}
`,
  "footer-with-newsletter": `import { Footer } from "@/components/ui/footer";
import {Input} from "@/components/ui/input";
import Button from "@/components/ui/button";

export function FooterWithNewsletter() {
  return (
    <Footer className="sm:footer-horizontal bg-base-200 text-base-content p-10 rounded-box">
      <Footer.Nav>
        <Footer.Title>Product</Footer.Title>
        <a className="link link-hover">Features</a>
        <a className="link link-hover">Pricing</a>
        <a className="link link-hover">Changelog</a>
      </Footer.Nav>
      <Footer.Nav>
        <Footer.Title>Company</Footer.Title>
        <a className="link link-hover">About</a>
        <a className="link link-hover">Careers</a>
        <a className="link link-hover">Press</a>
      </Footer.Nav>
      <Footer.Nav>
        <Footer.Title>Newsletter</Footer.Title>
        <p className="text-sm text-base-content/60">Get updates delivered to your inbox.</p>
        <div className="join mt-1">
          <Input
            type="email"
            placeholder="you@example.com"
            className="join-item w-52"
          />
          <Button color="primary" className="join-item">Subscribe</Button>
        </div>
      </Footer.Nav>
    </Footer>
  );
}
`,
  "footer-with-social": `import { Footer } from "@/components/ui/footer";

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
  </svg>
);

export function FooterWithSocial() {
  return (
    <Footer className="sm:footer-horizontal bg-neutral text-neutral-content p-10 rounded-box">
      <Footer.Aside>
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-full bg-neutral-content/20" />
          <span className="text-lg font-bold">Acme</span>
        </div>
        <p className="text-sm text-neutral-content/60 max-w-xs">
          Providing reliable tech since 1992.
        </p>
      </Footer.Aside>
      <Footer.Nav>
        <Footer.Title>Product</Footer.Title>
        <a className="link link-hover">Features</a>
        <a className="link link-hover">Pricing</a>
        <a className="link link-hover">Docs</a>
      </Footer.Nav>
      <Footer.Nav>
        <Footer.Title>Follow us</Footer.Title>
        <div className="flex gap-4">
          <a className="hover:text-neutral-content/60 transition-colors"><TwitterIcon /></a>
          <a className="hover:text-neutral-content/60 transition-colors"><GithubIcon /></a>
          <a className="hover:text-neutral-content/60 transition-colors"><YoutubeIcon /></a>
        </div>
      </Footer.Nav>
    </Footer>
  );
}
`,
  "hero-centered": `import { Hero } from "@/components/ui/hero";
import Button from "@/components/ui/button";

export function HeroCentered() {
  return (
    <Hero className="min-h-80 rounded-box bg-base-200">
      <Hero.Content className="text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">Hello there</h1>
          <p className="py-6 text-base-content/60">
            Build something amazing. Ship fast, stay lean, and focus on what matters.
          </p>
          <Button color="primary">Get Started</Button>
        </div>
      </Hero.Content>
    </Hero>
  );
}
`,
  "hero-saas-centered": `import { Hero } from "@/components/ui/hero";
import Button from "@/components/ui/button";

export function HeroSaasCentered() {
  return (
    <Hero className="min-h-96 rounded-box bg-gradient-to-br from-primary/10 via-base-200 to-secondary/10">
      <Hero.Content className="text-center flex-col gap-6">
        <div className="badge badge-primary badge-outline text-xs font-medium tracking-wide px-3 py-2">
          Now in public beta
        </div>
        <div className="max-w-xl">
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight">
            Ship features,{" "}
            <span className="text-primary">not infrastructure.</span>
          </h1>
          <p className="mt-4 text-lg text-base-content/60">
            Focus on your product. We handle auth, billing, and deployment so your team can move faster from day one.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          <Button color="primary" size="lg">Start for free</Button>
          <Button variant="ghost" size="lg">See how it works →</Button>
        </div>
        <p className="text-xs text-base-content/40">No credit card required · Free up to 3 projects</p>
      </Hero.Content>
    </Hero>
  );
}
`,
  "hero-saas-split": `import { Hero } from "@/components/ui/hero";
import Button from "@/components/ui/button";

export function HeroSaasSplit() {
  return (
    <Hero className="min-h-96 rounded-box bg-base-200">
      <Hero.Content className="flex-col lg:flex-row gap-16 items-center">
        <div className="max-w-md">
          <div className="badge badge-secondary badge-outline text-xs mb-4 px-3 py-2">
            Trusted by 10,000+ teams
          </div>
          <h1 className="text-4xl font-extrabold leading-snug">
            Analytics that actually make sense.
          </h1>
          <p className="mt-4 text-base-content/60">
            Understand your users in minutes, not weeks. Beautiful dashboards, zero setup.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button color="primary">Get started free</Button>
            <Button variant="outline">Book a demo</Button>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex -space-x-2">
              {["bg-primary", "bg-secondary", "bg-accent", "bg-neutral"].map((c) => (
                <div key={c} className={\`size-8 rounded-full border-2 border-base-200 \${c}\`} />
              ))}
            </div>
            <span className="text-sm text-base-content/60">Join 10k+ happy teams</span>
          </div>
        </div>

        {/* Mock dashboard card */}
        <div className="w-full max-w-sm shrink-0">
          <div className="card bg-base-100 shadow-2xl">
            <div className="card-body gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-base-content/60">Monthly Revenue</span>
                <span className="badge badge-success badge-sm">+24%</span>
              </div>
              <p className="text-4xl font-bold">$48,200</p>
              <div className="flex gap-1 items-end h-16">
                {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-primary/20"
                    style={{ height: \`\${h}%\` }}
                  />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-base-200">
                <div>
                  <p className="text-xs text-base-content/40">Active users</p>
                  <p className="font-semibold">3,842</p>
                </div>
                <div>
                  <p className="text-xs text-base-content/40">Conversion</p>
                  <p className="font-semibold">5.4%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Hero.Content>
    </Hero>
  );
}
`,
  "hero-with-figure-reversed": `import { Hero } from "@/components/ui/hero";
import Button from "@/components/ui/button";

export function HeroWithFigureReversed() {
  return (
    <Hero className="min-h-80 rounded-box bg-base-200">
      <Hero.Content className="flex-col lg:flex-row-reverse gap-12">
        <img
          src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
          className="max-w-52 rounded-box shadow-2xl"
          alt="Hero"
        />
        <div>
          <h1 className="text-4xl font-bold">Something new just dropped.</h1>
          <p className="py-4 text-base-content/60 max-w-sm">
            We just launched a feature you've been waiting for. Check it out and let us know what you think.
          </p>
          <Button color="primary">Explore now</Button>
        </div>
      </Hero.Content>
    </Hero>
  );
}
`,
  "hero-with-figure": `import { Hero } from "@/components/ui/hero";
import Button from "@/components/ui/button";

export function HeroWithFigure() {
  return (
    <Hero className="min-h-80 rounded-box bg-base-200">
      <Hero.Content className="flex-col lg:flex-row gap-12">
        <img
          src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
          className="max-w-52 rounded-box shadow-2xl"
          alt="Hero"
        />
        <div>
          <h1 className="text-4xl font-bold">Something new just dropped.</h1>
          <p className="py-4 text-base-content/60 max-w-sm">
            We just launched a feature you've been waiting for. Check it out and let us know what you think.
          </p>
          <Button color="primary">Explore now</Button>
        </div>
      </Hero.Content>
    </Hero>
  );
}
`,
  "hero-with-form": `import { Hero } from "@/components/ui/hero";
import Button from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";

export function HeroWithForm() {
  return (
    <Hero className="min-h-80 rounded-box bg-base-200">
      <Hero.Content className="flex-col lg:flex-row-reverse gap-12">
        <div className="text-center lg:text-left max-w-sm">
          <h1 className="text-4xl font-bold">Welcome back.</h1>
          <p className="py-4 text-base-content/60">
            Sign in to your account to continue where you left off.
          </p>
        </div>
        <div className="card w-full max-w-sm shrink-0 shadow-2xl bg-base-100">
          <div className="card-body">
            <fieldset className="fieldset gap-1">
              <Label>Email</Label>
              <Input type="email" placeholder="you@example.com" />
              <Label className="mt-2">Password</Label>
              <Input type="password" placeholder="••••••••" />
              <a className="link link-hover text-sm mt-1">Forgot password?</a>
              <Button color="primary" className="mt-4">Sign in</Button>
            </fieldset>
          </div>
        </div>
      </Hero.Content>
    </Hero>
  );
}
`,
  "hero-with-overlay": `import { Hero } from "@/components/ui/hero";
import Button from "@/components/ui/button";

export function HeroWithOverlay() {
  return (
    <Hero
      className="min-h-80 rounded-box"
      backgroundImage="https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp"
    >
      <Hero.Overlay className="rounded-box" />
      <Hero.Content className="text-center text-neutral-content">
        <div className="max-w-md">
          <h1 className="mb-4 text-5xl font-bold">Hello there</h1>
          <p className="mb-6 text-neutral-content/80">
            Build something amazing. Ship fast, stay lean, and focus on what matters.
          </p>
          <Button color="primary">Get Started</Button>
        </div>
      </Hero.Content>
    </Hero>
  );
}
`,
  "indicator-badge": `import { Indicator } from "@/components/ui/indicator";

export function IndicatorBadge() {
  return (
    <Indicator>
      <Indicator.Item vertical="top" horizontal="end">
        <div className="badge badge-primary">New</div>
      </Indicator.Item>
      <div className="grid w-32 h-32 rounded bg-base-300 place-items-center">
        Content
      </div>
    </Indicator>
  );
}
`,
  "indicator-button": `import { Indicator } from "@/components/ui/indicator";
import Button from "@/components/ui/button";

export function IndicatorButton() {
  return (
    <Indicator>
      <Indicator.Item vertical="top" horizontal="end">
        <span className="badge badge-secondary">12</span>
      </Indicator.Item>
      <Button>Inbox</Button>
    </Indicator>
  );
}
`,
  "indicator-placements": `import { Indicator } from "@/components/ui/indicator";

export function IndicatorPlacements() {
  return (
    <Indicator className="max-w-fit">
      <Indicator.Item vertical="top" horizontal="start">
        <span className="badge">↖︎</span>
      </Indicator.Item>
      <Indicator.Item vertical="top" horizontal="center">
        <span className="badge">↑</span>
      </Indicator.Item>
      <Indicator.Item vertical="top" horizontal="end">
        <span className="badge">↗︎</span>
      </Indicator.Item>
      <Indicator.Item vertical="middle" horizontal="start">
        <span className="badge">←</span>
      </Indicator.Item>
      <Indicator.Item vertical="middle" horizontal="center">
        <span className="badge">●</span>
      </Indicator.Item>
      <Indicator.Item vertical="middle" horizontal="end">
        <span className="badge">→</span>
      </Indicator.Item>
      <Indicator.Item vertical="bottom" horizontal="start">
        <span className="badge">↙︎</span>
      </Indicator.Item>
      <Indicator.Item vertical="bottom" horizontal="center">
        <span className="badge">↓</span>
      </Indicator.Item>
      <Indicator.Item vertical="bottom" horizontal="end">
        <span className="badge">↘︎</span>
      </Indicator.Item>
      <div className="grid w-60 h-32 bg-base-300 place-items-center">Box</div>
    </Indicator>
  );
}
`,
  "indicator-responsive": `import { Indicator } from "@/components/ui/indicator";

export function IndicatorResponsive() {
  return (
    <Indicator>
      <Indicator.Item vertical="top" horizontal="start" className="sm:indicator-middle md:indicator-bottom lg:indicator-center xl:indicator-end">
        <span className="badge badge-secondary">Responsive</span>
      </Indicator.Item>
      <div className="grid w-32 h-32 rounded bg-base-300 place-items-center">
        Content
      </div>
    </Indicator>
  );
}
`,
  "indicator-status": `import { Indicator } from "@/components/ui/indicator";

export function IndicatorStatus() {
  return (
    <Indicator>
      <Indicator.Item vertical="top" horizontal="end">
        <span className="status status-online size-3"></span>
      </Indicator.Item>
      <div className="grid w-32 h-32 rounded bg-base-300 place-items-center">
        <img
          className="size-10 rounded-full"
          src="https://img.daisyui.com/images/profile/demo/2@94w.webp"
          alt="user"
        />
      </div>
    </Indicator>
  );
}
`,
  "join-default": `import Join from "@/components/ui/join";
import Button from "@/components/ui/button";

export function JoinDefault() {
  return (
    <Join>
      <Button className="join-item">Button</Button>
      <Button className="join-item">Button</Button>
      <Button className="join-item">Button</Button>
    </Join>
  );
}
`,
  "join-mixed": `import Join from "@/components/ui/join";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Select from "@/components/ui/select";

export function JoinMixed() {
  return (  
    <Join >
      <Input className="w-40 join-item" placeholder="Search" />
      <Select defaultValue="" className="join-item">
        <option disabled value="">Filter</option>
        <option>Sci-fi</option>
        <option>Drama</option>
        <option>Action</option>
      </Select>
      <Button color="primary" className="join-item">Search</Button>
    </Join>
  );
}
`,
  "join-responsive": `import Join from "@/components/ui/join";
import Button from "@/components/ui/button";

export function JoinResponsive() {
  return (
    <Join >
        <Button className="join-item">Button</Button>
        <Button className="join-item">Button</Button>
        <Button className="join-item">Button</Button>
    </Join>
  );
}
`,
  "join-rounded": `import Join from "@/components/ui/join";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function JoinRounded() {
  return (
    <Join >
        <Input className="w-48 join-item" placeholder="Email address" />
        <Button color="primary" className="join-item rounded-r-full">Subscribe</Button>
    </Join>
  );
}
`,
  "join-vertical": `import Join from "@/components/ui/join";
import Button from "@/components/ui/button";

export function JoinVertical() {
  return (
    <Join >
        <Button className="join-item">Top</Button>
        <Button className="join-item">Middle</Button>
        <Button className="join-item">Bottom</Button>
    </Join>
  );
}
`,
  "stack-cards": `import Stack from "@/components/ui/stack";

export function StackCards() {
  return (
    <Stack>
      <div className="card bg-base-200 text-center shadow-md">
        <div className="card-body">A</div>
      </div>
      <div className="card bg-base-200 text-center shadow">
        <div className="card-body">B</div>
      </div>
      <div className="card bg-base-200 text-center shadow-sm">
        <div className="card-body">C</div>
      </div>
    </Stack>
  );
}
`,
  "stack-default": `import Stack from "@/components/ui/stack";

export function StackDefault() {
  return (
    <Stack className="h-20 w-32">
      <div className="grid rounded-box bg-primary text-primary-content place-content-center">1</div>
      <div className="grid rounded-box bg-accent text-accent-content place-content-center">2</div>
      <div className="grid rounded-box bg-secondary text-secondary-content place-content-center">3</div>
    </Stack>
  );
}
`,
  "stack-directions": `import Stack from "@/components/ui/stack";

const DIRS = ["bottom", "top", "start", "end"] as const;

function CardItem({ label }: { label: string }) {
  return (
    <div className="text-center border border-base-content card bg-base-100">
      <div className="card-body py-4 px-6">{label}</div>
    </div>
  );
}

export function StackDirections() {
  return (
    <div className="flex flex-wrap gap-12 justify-center items-end">
      {DIRS.map((align) => (
        <div key={align} className="flex flex-col items-center gap-3">
          <Stack align={align} className="size-28">
            <CardItem label="A" />
            <CardItem label="B" />
            <CardItem label="C" />
          </Stack>
          <span className="text-xs text-base-content/50">{align}</span>
        </div>
      ))}
    </div>
  );
}
`,
  "stack-images": `import Stack from "@/components/ui/stack";

export function StackImages() {
  return (
    <Stack className="w-48">
      <img src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp" alt="1" className="rounded-box" />
      <img src="https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp" alt="2" className="rounded-box" />
      <img src="https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp"    alt="3" className="rounded-box" />
    </Stack>
  );
}
`,
  "stack-notifications": `import Stack from "@/components/ui/stack";

const NOTIFICATIONS = [
  { title: "New message",    body: "Alex left a comment on your post.",      time: "2m ago"  },
  { title: "Pull request",   body: "feat/dashboard merged into main.",        time: "14m ago" },
  { title: "Deployment",     body: "Production deploy completed successfully.", time: "1h ago"  },
];

export function StackNotifications() {
  return (
    <Stack className="w-80">
      {NOTIFICATIONS.map(({ title, body, time }) => (
        <div key={title} className="card bg-base-100 shadow-md w-full">
          <div className="card-body py-4 gap-1">
            <div className="flex items-center justify-between">
              <h3 className="card-title text-sm">{title}</h3>
              <span className="text-xs text-base-content/40">{time}</span>
            </div>
            <p className="text-sm text-base-content/60">{body}</p>
          </div>
        </div>
      ))}
    </Stack>
  );
}
`,
  "stack-pricing": `import Stack from "@/components/ui/stack";
import Button from "@/components/ui/button";

export function StackPricing() {
  return (
    <Stack className="w-72">
      <div className="card bg-base-300 shadow-sm">
        <div className="card-body py-5">
          <p className="text-sm text-base-content/40 font-medium">Enterprise</p>
          <p className="text-2xl font-bold">Custom</p>
        </div>
      </div>
      <div className="card bg-base-200 shadow-md">
        <div className="card-body py-5">
          <p className="text-sm text-base-content/40 font-medium">Pro</p>
          <p className="text-2xl font-bold">$49 <span className="text-sm font-normal text-base-content/50">/ mo</span></p>
        </div>
      </div>
      <div className="card bg-base-100 shadow-xl border border-primary/20">
        <div className="card-body py-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-primary">Starter</p>
            <span className="badge badge-primary badge-sm">Popular</span>
          </div>
          <p className="text-3xl font-extrabold">$9 <span className="text-sm font-normal text-base-content/50">/ mo</span></p>
          <p className="text-sm text-base-content/60">Everything you need to get started.</p>
          <Button color="primary" size="sm" className="mt-2">Get started</Button>
        </div>
      </div>
    </Stack>
  );
}
`,
  "breadcrumbs-default": `import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export function BreadcrumbsDefault() {
  return (
    <Breadcrumbs>
      <Breadcrumbs.List>
        <Breadcrumbs.Item><a href="#">Home</a></Breadcrumbs.Item>
        <Breadcrumbs.Item><a href="#">Documents</a></Breadcrumbs.Item>
        <Breadcrumbs.Item>Add Document</Breadcrumbs.Item>
      </Breadcrumbs.List>
    </Breadcrumbs>
  );
}
`,
  "breadcrumbs-with-icons": `import { Breadcrumbs } from "@/components/ui/breadcrumbs";

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const FolderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7a2 2 0 012-2h4l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
  </svg>
);

const FileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

export function BreadcrumbsWithIcons() {
  return (
    <Breadcrumbs>
      <Breadcrumbs.List>
        <Breadcrumbs.Item>
          <a href="#" className="flex items-center gap-1"><HomeIcon />Home</a>
        </Breadcrumbs.Item>
        <Breadcrumbs.Item>
          <a href="#" className="flex items-center gap-1"><FolderIcon />Documents</a>
        </Breadcrumbs.Item>
        <Breadcrumbs.Item className="flex items-center gap-1">
          <FileIcon />Report.pdf
        </Breadcrumbs.Item>
      </Breadcrumbs.List>
    </Breadcrumbs>
  );
}
`,
  "dock-default": `import { Dock } from "@/components/ui/dock";

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const BellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

export function DockDefault() {
  return (
    <Dock defaultValue="home" className="relative w-full max-w-xs">
      <Dock.Item value="home"><HomeIcon /></Dock.Item>
      <Dock.Item value="search"><SearchIcon /></Dock.Item>
      <Dock.Item value="notifications"><BellIcon /></Dock.Item>
    </Dock>
  );
}
`,
  "dock-with-labels": `import { Dock } from "@/components/ui/dock";

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const InboxIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

export function DockWithLabels() {
  return (
    <Dock defaultValue="home" className="relative w-full max-w-xs">
      <Dock.Item value="home">
        <HomeIcon />
        <Dock.ItemLabel>Home</Dock.ItemLabel>
      </Dock.Item>
      <Dock.Item value="inbox">
        <InboxIcon />
        <Dock.ItemLabel>Inbox</Dock.ItemLabel>
      </Dock.Item>
      <Dock.Item value="profile">
        <UserIcon />
        <Dock.ItemLabel>Profile</Dock.ItemLabel>
      </Dock.Item>
    </Dock>
  );
}
`,
  "link-colors": `import Link from "@/components/ui/link";

export function LinkColors() {
  return (
    <div className="flex flex-wrap gap-4">
      <Link href="#" color="neutral">Neutral</Link>
      <Link href="#" color="primary">Primary</Link>
      <Link href="#" color="secondary">Secondary</Link>
      <Link href="#" color="accent">Accent</Link>
      <Link href="#" color="info">Info</Link>
      <Link href="#" color="success">Success</Link>
      <Link href="#" color="warning">Warning</Link>
      <Link href="#" color="error">Error</Link>
    </div>
  );
}
`,
  "link-default": `import Link from "@/components/ui/link";

export function LinkDefault() {
  return <Link href="#">Click me</Link>;
}
`,
  "link-hover": `import Link from "@/components/ui/link";

export function LinkHover() {
  return (
    <Link href="#" variant="hover">Show underline only on hover</Link>
  );
}
`,
  "link-in-text": `import Link from "@/components/ui/link";

export function LinkInText() {
  return (
    <p>
      Tailwind CSS resets the style of links by default.
      <br />
      Add the <code>link</code> class to make it look like a{" "}
      <Link href="#">normal link</Link> again.
    </p>
  );
}
`,
  "menu-active": `import { Menu } from "@/components/ui/menu";

export function MenuActive() {
  return (
    <Menu active="profile" className="bg-base-200 rounded-box w-56">
      <Menu.Item value="home"><a>Home</a></Menu.Item>
      <Menu.Item value="profile"><a>Profile</a></Menu.Item>
      <Menu.Item value="settings"><a>Settings</a></Menu.Item>
    </Menu>
  );
}
`,
  "menu-controlled": `"use client";
import { Menu } from "@/components/ui/menu";
import { useState } from "react";

export function MenuControlled() {
  const [active, setActive] = useState("home");

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-base-content/60">
        Active: <span className="font-mono text-primary">{active}</span>
      </p>
      <Menu active={active} className="bg-base-200 rounded-box w-56">
        <Menu.Item value="home">
          <a onClick={() => setActive("home")}>Home</a>
        </Menu.Item>
        <Menu.Item value="profile">
          <a onClick={() => setActive("profile")}>Profile</a>
        </Menu.Item>
        <Menu.Item value="settings">
          <a onClick={() => setActive("settings")}>Settings</a>
        </Menu.Item>
        <Menu.Item value="billing" disabled>
          <a>Billing</a>
        </Menu.Item>
      </Menu>
    </div>
  );
}
`,
  "menu-default": `import { Menu } from "@/components/ui/menu";

export function MenuDefault() {
  return (
    <Menu className="bg-base-200 rounded-box w-56">
      <Menu.Item><a>Home</a></Menu.Item>
      <Menu.Item><a>Profile</a></Menu.Item>
      <Menu.Item><a>Settings</a></Menu.Item>
    </Menu>
  );
}
`,
  "menu-disabled": `import { Menu } from "@/components/ui/menu";

export function MenuDisabled() {
  return (
    <Menu className="bg-base-200 rounded-box w-56">
      <Menu.Item><a>Enabled item</a></Menu.Item>
      <Menu.Item disabled><a>Disabled item</a></Menu.Item>
      <Menu.Item disabled><a>Disabled item</a></Menu.Item>
    </Menu>
  );
}
`,
  "menu-horizontal": `import { Menu } from "@/components/ui/menu";

export function MenuHorizontal() {
  return (
    <Menu direction="horizontal" className="bg-base-200 rounded-box">
      <Menu.Item><a>Home</a></Menu.Item>
      <Menu.Item><a>About</a></Menu.Item>
      <Menu.Item><a>Contact</a></Menu.Item>
    </Menu>
  );
}
`,
  "menu-links": `import { Menu } from "@/components/ui/menu";

export function MenuLinks() {
  return (
    <Menu className="bg-base-200 rounded-box w-56">
      <Menu.Item><a href="/">Home</a></Menu.Item>
      <Menu.Item><a href="/about">About</a></Menu.Item>
      <Menu.Item><a href="/contact">Contact</a></Menu.Item>
    </Menu>
  );
}
`,
  "menu-sizes": `import { Menu } from "@/components/ui/menu";

export function MenuSizes() {
  return (
    <div className="grid gap-6">
      <Menu size="xs" className="bg-base-200 rounded-box w-56">
        <Menu.Item><a>Xsmall 1</a></Menu.Item>
        <Menu.Item><a>Xsmall 2</a></Menu.Item>
      </Menu>
      <Menu size="sm" className="bg-base-200 rounded-box w-56">
        <Menu.Item><a>Small 1</a></Menu.Item>
        <Menu.Item><a>Small 2</a></Menu.Item>
      </Menu>
      <Menu size="md" className="bg-base-200 rounded-box w-56">
        <Menu.Item><a>Medium 1</a></Menu.Item>
        <Menu.Item><a>Medium 2</a></Menu.Item>
      </Menu>
      <Menu size="lg" className="bg-base-200 rounded-box w-56">
        <Menu.Item><a>Large 1</a></Menu.Item>
        <Menu.Item><a>Large 2</a></Menu.Item>
      </Menu>
      <Menu size="xl" className="bg-base-200 rounded-box w-56">
        <Menu.Item><a>Xlarge 1</a></Menu.Item>
        <Menu.Item><a>Xlarge 2</a></Menu.Item>
      </Menu>
    </div>
  );
}
`,
  "menu-with-submenu": `import { Menu } from "@/components/ui/menu";

export function MenuWithSubmenu() {
  return (
    <Menu className="bg-base-200 rounded-box w-56">
      <Menu.Item><a>Home</a></Menu.Item>
      <Menu.Item value="products">
        <a>Products</a>
        <Menu.SubMenu>
          <Menu.Item><a>All Products</a></Menu.Item>
          <Menu.Item><a>Categories</a></Menu.Item>
          <Menu.Item><a>Brands</a></Menu.Item>
        </Menu.SubMenu>
      </Menu.Item>
      <Menu.Item><a>Contact</a></Menu.Item>
    </Menu>
  );
}
`,
  "menu-with-title": `import { Menu } from "@/components/ui/menu";

export function MenuWithTitle() {
  return (
    <Menu className="bg-base-200 rounded-box w-56">
      <Menu.Title>Main</Menu.Title>
      <Menu.Item><a>Dashboard</a></Menu.Item>
      <Menu.Item><a>Analytics</a></Menu.Item>
      <Menu.Title>Settings</Menu.Title>
      <Menu.Item><a>Account</a></Menu.Item>
      <Menu.Item><a>Privacy</a></Menu.Item>
      <Menu.Item disabled><a>Billing</a></Menu.Item>
    </Menu>
  );
}
`,
  "navbar-default": `import { Navbar } from "@/components/ui/navbar";
import Button from "@/components/ui/button";

export function NavbarDefault() {
  return (
    <Navbar className="bg-base-100 shadow-sm rounded-box w-full max-w-2xl">
      <Navbar.Start>
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </Navbar.Start>
      <Navbar.Center>
        <div className="flex gap-1">
          <a className="btn btn-ghost btn-sm">Home</a>
          <a className="btn btn-ghost btn-sm">About</a>
          <a className="btn btn-ghost btn-sm">Blog</a>
        </div>
      </Navbar.Center>
      <Navbar.End>
        <Button color="primary" size="sm">Get started</Button>
      </Navbar.End>
    </Navbar>
  );
}
`,
  "navbar-with-dropdown": `import { Navbar } from "@/components/ui/navbar";
import Button from "@/components/ui/button";

export function NavbarWithDropdown() {
  return (
    <Navbar className="bg-base-100 shadow-sm rounded-box w-full max-w-2xl">
      <Navbar.Start>
        <div className="dropdown">
          <Button variant="ghost" shape="circle">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </Button>
          <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
            <li><a>Homepage</a></li>
            <li><a>Portfolio</a></li>
            <li><a>About</a></li>
          </ul>
        </div>
      </Navbar.Start>
      <div className="navbar-center">
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>
      <Navbar.End>
        <Button variant="ghost" shape="circle">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </Button>
      </Navbar.End>
    </Navbar>
  );
}
`,
  "pagination-default": `import { Pagination } from "@/components/ui/pagination";

export function PaginationDefault() {
  return (
    <Pagination defaultValue={2}>
      <Pagination.Item value={1}>1</Pagination.Item>
      <Pagination.Item value={2}>2</Pagination.Item>
      <Pagination.Item value={3}>3</Pagination.Item>
      <Pagination.Item value={4}>4</Pagination.Item>
      <Pagination.Item value={5}>5</Pagination.Item>
    </Pagination>
  );
}
`,
  "pagination-sizes": `import { Pagination } from "@/components/ui/pagination";

export function PaginationSizes() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Pagination defaultValue={2}>
        <Pagination.Item value={1} size="xs">1</Pagination.Item>
        <Pagination.Item value={2} size="xs">2</Pagination.Item>
        <Pagination.Item value={3} size="xs">3</Pagination.Item>
      </Pagination>
      <Pagination defaultValue={2}>
        <Pagination.Item value={1} size="sm">1</Pagination.Item>
        <Pagination.Item value={2} size="sm">2</Pagination.Item>
        <Pagination.Item value={3} size="sm">3</Pagination.Item>
      </Pagination>
      <Pagination defaultValue={2}>
        <Pagination.Item value={1} size="md">1</Pagination.Item>
        <Pagination.Item value={2} size="md">2</Pagination.Item>
        <Pagination.Item value={3} size="md">3</Pagination.Item>
      </Pagination>
      <Pagination defaultValue={2}>
        <Pagination.Item value={1} size="lg">1</Pagination.Item>
        <Pagination.Item value={2} size="lg">2</Pagination.Item>
        <Pagination.Item value={3} size="lg">3</Pagination.Item>
      </Pagination>
    </div>
  );
}
`,
  "pagination-with-prev-next": `import { Pagination } from "@/components/ui/pagination";

export function PaginationWithPrevNext() {
  return (
    <Pagination defaultValue={3}>
      <Pagination.Item value="prev" disabled>«</Pagination.Item>
      <Pagination.Item value={1}>1</Pagination.Item>
      <Pagination.Item value={2}>2</Pagination.Item>
      <Pagination.Item value={3}>3</Pagination.Item>
      <Pagination.Item value={4}>4</Pagination.Item>
      <Pagination.Item value="next">»</Pagination.Item>
    </Pagination>
  );
}
`,
  "steps-default": `import { Steps } from "@/components/ui/steps";

export function StepsDefault() {
  return (
    <Steps activeStep={1}>
      <Steps.Item>Register</Steps.Item>
      <Steps.Item>Choose plan</Steps.Item>
      <Steps.Item>Purchase</Steps.Item>
      <Steps.Item>Receive product</Steps.Item>
    </Steps>
  );
}
`,
  "steps-vertical": `import { Steps } from "@/components/ui/steps";

export function StepsVertical() {
  return (
    <Steps direction="vertical" activeStep={2}>
      <Steps.Item>Register</Steps.Item>
      <Steps.Item>Choose plan</Steps.Item>
      <Steps.Item>Purchase</Steps.Item>
      <Steps.Item>Receive product</Steps.Item>
    </Steps>
  );
}
`,
  "tabs-border": `import { Tabs } from "@/components/ui/tabs";

export function TabsBorder() {
  return (
    <Tabs defaultValue="tab1" variant="border">
      <Tabs.List>
        <Tabs.Trigger value="tab1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab2">Tab 2</Tabs.Trigger>
        <Tabs.Trigger value="tab3">Tab 3</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab1">
        <p className="py-4">Tab 1 content</p>
      </Tabs.Content>
      <Tabs.Content value="tab2">
        <p className="py-4">Tab 2 content</p>
      </Tabs.Content>
      <Tabs.Content value="tab3">
        <p className="py-4">Tab 3 content</p>
      </Tabs.Content>
    </Tabs>
  );
}
`,
  "tabs-box": `import { Tabs } from "@/components/ui/tabs";

export function TabsBox() {
  return (
    <Tabs defaultValue="tab1" variant="box">
      <Tabs.List>
        <Tabs.Trigger value="tab1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab2">Tab 2</Tabs.Trigger>
        <Tabs.Trigger value="tab3">Tab 3</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab1">
        <p className="py-4">Tab 1 content</p>
      </Tabs.Content>
      <Tabs.Content value="tab2">
        <p className="py-4">Tab 2 content</p>
      </Tabs.Content>
      <Tabs.Content value="tab3">
        <p className="py-4">Tab 3 content</p>
      </Tabs.Content>
    </Tabs>
  );
}
`,
  "tabs-default": `import { Tabs } from "@/components/ui/tabs";

export function TabsDefault() {
  return (
    <Tabs defaultValue="tab1">
      <Tabs.List>
        <Tabs.Trigger value="tab1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab2">Tab 2</Tabs.Trigger>
        <Tabs.Trigger value="tab3">Tab 3</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab1">
        <p className="py-4">Tab 1 content</p>
      </Tabs.Content>
      <Tabs.Content value="tab2">
        <p className="py-4">Tab 2 content</p>
      </Tabs.Content>
      <Tabs.Content value="tab3">
        <p className="py-4">Tab 3 content</p>
      </Tabs.Content>
    </Tabs>
  );
}
`,
  "tabs-lift": `import { Tabs } from "@/components/ui/tabs";

export function TabsLift() {
  return (
    <Tabs defaultValue="tab1" variant="lift">
      <Tabs.List>
        <Tabs.Trigger value="tab1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab2">Tab 2</Tabs.Trigger>
        <Tabs.Trigger value="tab3">Tab 3</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab1">
        <p className="p-4">Tab 1 content</p>
      </Tabs.Content>
      <Tabs.Content value="tab2">
        <p className="p-4">Tab 2 content</p>
      </Tabs.Content>
      <Tabs.Content value="tab3">
        <p className="p-4">Tab 3 content</p>
      </Tabs.Content>
    </Tabs>
  );
}
`,
  "block-auth-magic": `"use client";

import { useState } from "react";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function BlockAuthMagic() {
  const [sentTo, setSentTo] = useState<string | null>(null);

  return (
    <section className="grid w-full place-items-center bg-base-200 px-6 py-20">
      <div className="w-full max-w-sm text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-base-100 text-primary shadow-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
            <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
          </svg>
        </span>

        {sentTo ? (
          <div aria-live="polite">
            <h2 className="mt-6 text-2xl font-bold">Check your inbox</h2>
            <p className="mt-2 text-pretty text-base-content/70">
              We sent a sign-in link to <span className="font-medium text-base-content">{sentTo}</span>. It
              expires in 15 minutes.
            </p>
            <Button variant="ghost" size="sm" className="mt-6" onClick={() => setSentTo(null)}>
              Use a different email
            </Button>
          </div>
        ) : (
          <div>
            <h2 className="mt-6 text-2xl font-bold">Sign in without a password</h2>
            <p className="mt-2 text-pretty text-base-content/70">
              Enter your email and we&apos;ll send you a link that signs you in.
            </p>
            <form
              className="mt-8 flex flex-col gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                setSentTo(String(data.get("email")));
              }}
            >
              <label htmlFor="magic-email" className="sr-only">
                Email address
              </label>
              <Input id="magic-email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" className="w-full" />
              <Button type="submit" color="primary" block>
                Email me a link
              </Button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
`,
  "block-auth-otp": `"use client";

import { useRef } from "react";
import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const LENGTH = 6;

export function BlockAuthOtp() {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function handleInput(index: number, input: HTMLInputElement) {
    const digits = input.value.replace(/\\D/g, "");
    if (digits.length <= 2) {
      // Typed one digit (possibly over an existing one): keep the newest.
      input.value = digits.slice(-1);
      if (input.value) inputs.current[index + 1]?.focus();
      return;
    }
    // A pasted or autofilled code: spread it across the following boxes.
    digits.split("").slice(0, LENGTH - index).forEach((digit, offset) => {
      const box = inputs.current[index + offset];
      if (box) box.value = digit;
    });
    inputs.current[Math.min(index + digits.length, LENGTH - 1)]?.focus();
  }

  function handleKeyDown(index: number, event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !event.currentTarget.value && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  }

  return (
    <section className="grid w-full place-items-center bg-base-200 px-6 py-16">
      <Card variant="border" className="w-full max-w-md border-base-300">
        <Card.Body centered className="gap-5 sm:p-8">
          <div>
            <h2 className="text-2xl font-bold">Enter your code</h2>
            <p className="mt-1 text-sm text-pretty text-base-content/70">
              We sent a 6-digit code to <span className="font-medium text-base-content">you@company.com</span>.
            </p>
          </div>

          <form className="flex w-full flex-col gap-6" onSubmit={(event) => event.preventDefault()}>
            <fieldset className="flex justify-center gap-2">
              <legend className="sr-only">Verification code</legend>
              {Array.from({ length: LENGTH }, (_, index) => (
                <Input
                  key={index}
                  ref={(element) => {
                    inputs.current[index] = element;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  maxLength={LENGTH}
                  aria-label={\`Digit \${index + 1}\`}
                  className="size-12 px-0 text-center text-xl font-semibold tabular-nums sm:size-14"
                  onChange={(event) => handleInput(index, event.target)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onFocus={(event) => event.target.select()}
                />
              ))}
            </fieldset>
            <Button type="submit" color="primary" block>
              Verify
            </Button>
          </form>

          <p className="text-sm text-base-content/70">
            Didn&apos;t get it?{" "}
            <Button type="button" variant="link" color="primary" size="sm" className="h-auto min-h-0 px-0 align-baseline font-medium">
              Send a new code
            </Button>
          </p>
        </Card.Body>
      </Card>
    </section>
  );
}
`,
  "block-auth-signup": `"use client";

import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";
import Checkbox from "@/components/ui/checkbox";
import { Fieldset } from "@/components/ui/fieldset";
import { Input } from "@/components/ui/input";
import Link from "@/components/ui/link";

export function BlockAuthSignup() {
  return (
    <section className="grid w-full place-items-center bg-base-200 px-6 py-16">
      <Card variant="border" className="w-full max-w-md border-base-300">
        <Card.Body className="gap-5 sm:p-8">
          <div>
            <h2 className="text-2xl font-bold">Create your account</h2>
            <p className="mt-1 text-sm text-base-content/70">Free for 14 days. No card required.</p>
          </div>

          <form className="flex flex-col gap-1" onSubmit={(event) => event.preventDefault()}>
            <Fieldset className="py-1">
              <Fieldset.Legend>Full name</Fieldset.Legend>
              <Input name="name" autoComplete="name" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-1">
              <Fieldset.Legend>Work email</Fieldset.Legend>
              <Input type="email" name="email" autoComplete="email" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-1">
              <Fieldset.Legend>Password</Fieldset.Legend>
              <Input type="password" name="password" autoComplete="new-password" minLength={8} required className="w-full" />
              <Fieldset.Description>At least 8 characters.</Fieldset.Description>
            </Fieldset>
            <label className="mt-2 flex items-start gap-3 text-sm text-base-content/70">
              <Checkbox required size="sm" className="mt-0.5" />
              <span>
                I agree to the{" "}
                <Link href="#">
                  terms
                </Link>{" "}
                and{" "}
                <Link href="#">
                  privacy policy
                </Link>
                .
              </span>
            </label>
            <Button type="submit" color="primary" block className="mt-4">
              Create account
            </Button>
          </form>

          <p className="text-center text-sm text-base-content/70">
            Already have an account?{" "}
            <Link href="#" color="primary" className="font-medium">
              Sign in
            </Link>
          </p>
        </Card.Body>
      </Card>
    </section>
  );
}
`,
  "block-auth-split": `"use client";

import Button from "@/components/ui/button";
import { Fieldset } from "@/components/ui/fieldset";
import { Input } from "@/components/ui/input";
import Link from "@/components/ui/link";

export function BlockAuthSplit() {
  return (
    <section className="grid min-h-[40rem] w-full bg-base-100 lg:grid-cols-2">
      <div className="flex flex-col px-6 py-10 sm:px-12">
        <a href="#" className="flex items-center gap-2 text-lg font-bold">
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
            <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
          </svg>
          Lumen
        </a>

        <div className="mx-auto my-auto w-full max-w-sm py-12">
          <h2 className="text-3xl font-bold tracking-tight">Sign in</h2>
          <p className="mt-2 text-base-content/70">Good to see you again.</p>

          <form className="mt-8 flex flex-col gap-1" onSubmit={(event) => event.preventDefault()}>
            <Fieldset className="py-1">
              <Fieldset.Legend>Email</Fieldset.Legend>
              <Input type="email" name="email" autoComplete="email" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-1">
              <Fieldset.Legend className="flex w-full justify-between">
                Password
                <Link href="#" variant="hover" className="text-xs font-normal text-base-content/70">
                  Forgot password?
                </Link>
              </Fieldset.Legend>
              <Input type="password" name="password" autoComplete="current-password" required className="w-full" />
            </Fieldset>
            <Button type="submit" color="primary" block className="mt-4">
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-sm text-base-content/70">
            New here?{" "}
            <Link href="#" color="primary" className="font-medium">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      <div className="relative hidden p-3 lg:block">
        <div className="relative size-full overflow-hidden rounded-box">
          <img
            src="/images/blocks/photo-violet.svg"
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral/90 via-neutral/20 to-transparent" />
          <figure className="absolute inset-x-0 bottom-0 p-10 text-neutral-content">
            <blockquote className="text-xl font-medium text-balance">
              &ldquo;Lumen is the first tool our whole company opens every
              morning.&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm text-neutral-content/80">Maya Lindqvist, Northwind</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
`,
  "block-login": `"use client";

import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";
import Checkbox from "@/components/ui/checkbox";
import { Fieldset } from "@/components/ui/fieldset";
import { Input } from "@/components/ui/input";
import Divider from "@/components/ui/divider";
import Link from "@/components/ui/link";

export function BlockLogin() {
  return (
    <section className="grid w-full place-items-center bg-base-200 px-6 py-16">
      <Card variant="border" className="w-full max-w-sm border-base-300">
        <Card.Body className="gap-5">
          <div>
            <h2 className="text-2xl font-bold">Welcome back</h2>
            <p className="mt-1 text-sm text-base-content/70">
              Sign in to continue to your dashboard.
            </p>
          </div>

          <Button variant="outline" block>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
            </svg>
            Continue with GitHub
          </Button>

          <Divider className="my-0 text-xs text-base-content/60">
            or use your email
          </Divider>

          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => event.preventDefault()}
          >
            <Fieldset className="gap-1 py-0">
              <label htmlFor="login-email" className="label">
                Email
              </label>
              <Input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className="w-full"
              />
            </Fieldset>

            <Fieldset className="gap-1 py-0">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="label">
                  Password
                </label>
                <Link href="#" variant="hover" className="text-xs">
                  Forgot password?
                </Link>
              </div>
              <Input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                className="w-full"
              />
            </Fieldset>

            <label className="label cursor-pointer gap-2 text-sm">
              <Checkbox size="sm" name="remember" />
              Keep me signed in
            </label>

            <Button type="submit" color="primary" block>
              Sign in
            </Button>
          </form>

          <p className="text-center text-sm text-base-content/70">
            No account yet?{" "}
            <Link href="#" color="primary">
              Create one
            </Link>
          </p>
        </Card.Body>
      </Card>
    </section>
  );
}
`,
  "block-contact-cards": `import Link from "@/components/ui/link";

const CHANNELS = [
  { title: "Sales", description: "Plans, quotes and team demos.", action: "sales@lumen.example", href: "mailto:sales@lumen.example", icon: "M4 19V9m6 10V5m6 14v-7m4 7H2" },
  { title: "Support", description: "Help with your account or a bug.", action: "Open a ticket", href: "#", icon: "M4 5h16v11H8l-4 4V5Z" },
  { title: "Press", description: "Logos, photos and interviews.", action: "press@lumen.example", href: "mailto:press@lumen.example", icon: "M5 4h11l3 3v13H5V4Zm4 6h6m-6 4h6" },
];

export function BlockContactCards() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">How can we help?</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Reach the right team directly. Most questions get an answer the same day.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {CHANNELS.map((channel) => (
            <li key={channel.title} className="flex flex-col rounded-box border border-base-300 p-6">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-6 text-primary" aria-hidden="true">
                <path d={channel.icon} />
              </svg>
              <h3 className="mt-6 text-lg font-semibold">{channel.title}</h3>
              <p className="mt-1 grow text-base-content/70">{channel.description}</p>
              <Link href={channel.href} color="primary" variant="hover" className="mt-6 font-medium">
                {channel.action}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-contact-faq": `"use client";

import { Accordion } from "@/components/ui/accordion";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";

const FAQS = [
  { q: "When will I hear back?", a: "Within one business day, usually much sooner." },
  { q: "Can I book a call instead?", a: "Yes, mention a few times that suit you in your message." },
  { q: "Do you work with agencies?", a: "We have a partner program with shared billing and co-branding." },
];

export function BlockContactFaq() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Send us a note</h2>
          <form className="mt-8 flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="contact-faq-email" className="sr-only">
              Email
            </label>
            <Input id="contact-faq-email" type="email" autoComplete="email" required placeholder="Email" className="w-full" />
            <label htmlFor="contact-faq-message" className="sr-only">
              Message
            </label>
            <Textarea id="contact-faq-message" rows={5} required placeholder="How can we help?" className="w-full" />
            <Button type="submit" color="primary" className="self-start">
              Send message
            </Button>
          </form>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Before you write</h3>
          <Accordion className="mt-2">
            {FAQS.map((faq) => (
              <Accordion.Item key={faq.q} icon="arrow">
                <Accordion.Trigger>{faq.q}</Accordion.Trigger>
                <Accordion.Content className="text-base text-base-content/70">{faq.a}</Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
`,
  "block-contact-form": `"use client";

import Button from "@/components/ui/button";
import Checkbox from "@/components/ui/checkbox";
import { Fieldset } from "@/components/ui/fieldset";
import { Input } from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";
import Link from "@/components/ui/link";

export function BlockContactForm() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Get in touch</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Tell us a bit about your project. We reply within one business day.
          </p>
        </div>

        <form className="mt-10 grid gap-4 sm:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
          <Fieldset className="py-0">
            <Fieldset.Legend>First name</Fieldset.Legend>
            <Input name="first-name" autoComplete="given-name" required className="w-full" />
          </Fieldset>
          <Fieldset className="py-0">
            <Fieldset.Legend>Last name</Fieldset.Legend>
            <Input name="last-name" autoComplete="family-name" required className="w-full" />
          </Fieldset>
          <Fieldset className="py-0 sm:col-span-2">
            <Fieldset.Legend>Email</Fieldset.Legend>
            <Input type="email" name="email" autoComplete="email" required className="w-full" />
          </Fieldset>
          <Fieldset className="py-0 sm:col-span-2">
            <Fieldset.Legend>Message</Fieldset.Legend>
            <Textarea name="message" rows={5} required className="w-full" placeholder="What are you working on?" />
          </Fieldset>
          <label className="flex items-start gap-3 text-sm text-base-content/70 sm:col-span-2">
            <Checkbox required className="mt-0.5" />
            <span>
              I agree to the{" "}
              <Link href="#">
                privacy policy
              </Link>
              .
            </span>
          </label>
          <Button type="submit" color="primary" className="sm:col-span-2">
            Send message
          </Button>
        </form>
      </div>
    </section>
  );
}
`,
  "block-contact-locations": `import Link from "@/components/ui/link";
import Button from "@/components/ui/button";

const OFFICES = [
  { city: "Berlin", address: "Torstraße 1, 10119 Berlin", hours: "Mon–Fri, 9:00–18:00", image: "/images/blocks/photo-cool.svg" },
  { city: "Lisbon", address: "Rua Augusta 100, 1100-053 Lisbon", hours: "Mon–Fri, 9:00–18:00", image: "/images/blocks/photo-warm.svg" },
];

export function BlockContactLocations() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Visit us</h2>
          <p className="text-base-content/70">
            Or write to{" "}
            <Link href="mailto:hello@lumen.example" className="font-medium text-base-content">
              hello@lumen.example
            </Link>
          </p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {OFFICES.map((office) => (
            <li key={office.city} className="overflow-hidden rounded-box bg-base-100 shadow-sm">
              <img src={office.image} alt={\`The \${office.city} office\`} className="aspect-[16/9] w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{office.city}</h3>
                <address className="mt-2 text-base-content/70 not-italic">{office.address}</address>
                <p className="mt-1 text-sm text-base-content/60">{office.hours}</p>
                <Button variant="outline" size="sm" className="mt-5">
                  Get directions
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-contact-split": `"use client";

import Button from "@/components/ui/button";
import { Fieldset } from "@/components/ui/fieldset";
import { Input } from "@/components/ui/input";
import Select from "@/components/ui/select";
import Textarea from "@/components/ui/textarea";

const DETAILS = [
  { label: "Email", value: "hello@lumen.example", icon: "M3 6h18v12H3zM3 7l9 6 9-6" },
  { label: "Phone", value: "+49 30 1234 5678", icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" },
  { label: "Office", value: "Torstraße 1, 10119 Berlin", icon: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
];

export function BlockContactSplit() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Talk to our team</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Questions about plans, a demo for your team or help with a
            migration. Pick whatever is easiest.
          </p>
          <ul className="mt-10 flex flex-col gap-6">
            {DETAILS.map((item) => (
              <li key={item.label} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-field bg-base-100 text-primary shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                </span>
                <div>
                  <p className="text-sm text-base-content/60">{item.label}</p>
                  <p className="font-medium">{item.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form className="rounded-box bg-base-100 p-6 shadow-sm sm:p-8" onSubmit={(event) => event.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Fieldset className="py-0">
              <Fieldset.Legend>Name</Fieldset.Legend>
              <Input name="name" autoComplete="name" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-0">
              <Fieldset.Legend>Work email</Fieldset.Legend>
              <Input type="email" name="email" autoComplete="email" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-0 sm:col-span-2">
              <Fieldset.Legend>Topic</Fieldset.Legend>
              <Select name="topic" defaultValue="demo" className="w-full">
                <option value="demo">Book a demo</option>
                <option value="pricing">Pricing question</option>
                <option value="migration">Help with migration</option>
                <option value="other">Something else</option>
              </Select>
            </Fieldset>
            <Fieldset className="py-0 sm:col-span-2">
              <Fieldset.Legend>Message</Fieldset.Legend>
              <Textarea name="message" rows={4} className="w-full" />
            </Fieldset>
          </div>
          <Button type="submit" color="primary" block className="mt-6">
            Send
          </Button>
        </form>
      </div>
    </section>
  );
}
`,
  "block-cta-app": `import { MockupPhone } from "@/components/ui/mockup";
import Button from "@/components/ui/button";

const STORES = [
  { label: "App Store", sub: "Download on the" },
  { label: "Google Play", sub: "Get it on" },
];

export function BlockCtaApp() {
  return (
    <section className="w-full overflow-hidden bg-base-200 px-6 pt-16 sm:pt-24">
      <div className="mx-auto grid max-w-6xl items-end gap-12 md:grid-cols-2">
        <div className="pb-16 md:self-center md:pb-24">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your gym in your pocket
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Book classes, track every set and get plans that adapt to how your
            week actually went.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {STORES.map((store) => (
              <Button key={store.label} color="neutral" className="h-auto gap-3 py-2 text-start">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
                  <rect x="6" y="2" width="12" height="20" rx="2.5" />
                  <path d="M11 18h2" />
                </svg>
                <span className="flex flex-col leading-tight">
                  <span className="text-[0.65rem] font-normal opacity-80">{store.sub}</span>
                  <span className="text-base">{store.label}</span>
                </span>
              </Button>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <MockupPhone className="-mb-40 scale-90 sm:-mb-32 sm:scale-100">
            <MockupPhone.Camera />
            <MockupPhone.Display>
              <img
                src="/images/blocks/ui-phone.svg"
                alt="The app showing today's workout"
                className="size-full object-cover"
              />
            </MockupPhone.Display>
          </MockupPhone>
        </div>
      </div>
    </section>
  );
}
`,
  "block-cta-banner": `import Button from "@/components/ui/button";

export function BlockCtaBanner() {
  return (
    <section className="relative isolate w-full overflow-hidden px-6 py-24 sm:py-32">
      <img
        src="/images/blocks/photo-dark.svg"
        alt=""
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-neutral/70" />

      <div className="mx-auto max-w-2xl text-center text-neutral-content">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          Work from a desk with a view
        </h2>
        <p className="mt-4 text-lg text-pretty text-neutral-content/80">
          Day passes from €19 in 60 coworking spaces across Europe. Book in the
          morning, sit down by lunch.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button color="primary">Find a space</Button>
          <Button variant="outline" className="border-neutral-content/40 text-neutral-content hover:border-neutral-content hover:bg-neutral-content/10">
            List your space
          </Button>
        </div>
      </div>
    </section>
  );
}
`,
  "block-cta-card": `import Button from "@/components/ui/button";

export function BlockCtaCard() {
  return (
    <section className="w-full bg-base-200 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-box bg-primary p-8 text-primary-content shadow-lg sm:p-12 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Ready when your team is
          </h2>
          <p className="mt-3 text-lg text-pretty text-primary-content/80">
            Invite your team, import your work and be up and running before
            your next standup.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button className="border-none bg-primary-content text-primary hover:bg-primary-content/90">
            Start free trial
          </Button>
          <Button variant="ghost" className="text-primary-content hover:bg-primary-content/10">
            Book a demo
          </Button>
        </div>
      </div>
    </section>
  );
}
`,
  "block-cta-newsletter": `"use client";

import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function BlockCtaNewsletter() {
  return (
    <section className="w-full bg-base-100 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-box bg-base-200 p-6 sm:p-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Get the recipe of the week
          </h2>
          <p className="mt-3 text-lg text-pretty text-base-content/70">
            One tested recipe every Sunday, with a shopping list you can send to
            your phone.
          </p>
        </div>

        <div>
          <form
            className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_max-content]"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="cta-email" className="sr-only">
              Email address
            </label>
            <Input id="cta-email" type="email" required autoComplete="email" placeholder="you@example.com" className="w-full" />
            <Button type="submit" color="primary">
              Send me recipes
            </Button>
          </form>
          <p className="mt-3 text-sm text-base-content/60">
            Join 31,000 home cooks. Unsubscribe with one click.
          </p>
        </div>
      </div>
    </section>
  );
}
`,
  "block-cta-split": `import Button from "@/components/ui/button";

export function BlockCtaSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your first 100 orders are on us
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Open your shop today and we waive all transaction fees until your
            hundredth sale.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button color="primary">Open your shop</Button>
            <Button variant="outline">Talk to sales</Button>
          </div>
        </div>
        <img
          src="/images/blocks/photo-warm.svg"
          alt="Packed orders ready to ship"
          className="aspect-[4/3] w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
        />
      </div>
    </section>
  );
}
`,
  "block-faq-accordion": `import { Accordion } from "@/components/ui/accordion";
import Button from "@/components/ui/button";

const FAQS = [
  { q: "Is there a free plan?", a: "Yes. The free plan includes up to three projects and two team members, with no time limit." },
  { q: "Can I change plans later?", a: "Any time. Upgrades apply right away; downgrades take effect at the end of your billing period." },
  { q: "Where is my data stored?", a: "In the EU by default, with a US region available on the Business plan. Data is encrypted at rest and in transit." },
  { q: "Do you offer discounts for non-profits?", a: "Registered non-profits and schools get 50% off any paid plan. Write to us with proof of status." },
  { q: "How do I cancel?", a: "From Settings → Billing. You keep access until the end of the period and can export everything." },
];

export function BlockFaqAccordion() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Everything about plans, billing and your data.
          </p>
        </div>

        <Accordion joined className="mt-10 w-full">
          {FAQS.map((faq, index) => (
            <Accordion.Item key={faq.q} joined icon="plus" defaultOpen={index === 0}>
              <Accordion.Trigger>{faq.q}</Accordion.Trigger>
              <Accordion.Content className="text-base-content/70">{faq.a}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold">Still have questions?</h3>
          <p className="mt-2 text-base-content/70">We reply within a few hours, every day.</p>
          <Button variant="outline" className="mt-5">
            Contact support
          </Button>
        </div>
      </div>
    </section>
  );
}
`,
  "block-faq-contact": `import { Accordion } from "@/components/ui/accordion";
import { Avatar } from "@/components/ui/avatar";
import Button from "@/components/ui/button";

const FAQS = [
  { q: "What does onboarding include?", a: "A kickoff call, data import from your current tool and two training sessions for your team." },
  { q: "Can we try it with real data?", a: "Yes. Every trial runs on a private workspace you can keep if you decide to buy." },
  { q: "Do you sign a DPA?", a: "We sign our standard DPA on request and review custom terms for Enterprise plans." },
  { q: "Is SSO included?", a: "SAML and SCIM come with the Business and Enterprise plans at no extra cost." },
];

export function BlockFaqContact() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Questions from buyers
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-[3fr_2fr]">
          <Accordion>
            {FAQS.map((faq, index) => (
              <Accordion.Item key={faq.q} icon="plus" defaultOpen={index === 0} className="first:mt-0">
                <Accordion.Trigger>{faq.q}</Accordion.Trigger>
                <Accordion.Content className="text-base text-base-content/70">{faq.a}</Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion>

          <aside className="flex flex-col rounded-box bg-base-200 p-6 sm:p-8 lg:self-start">
            <Avatar
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt=""
              size="sm"
              status="online"
            />
            <h3 className="mt-5 text-xl font-semibold">Talk to Nora from sales</h3>
            <p className="mt-2 text-base-content/70">
              A 20-minute call to see if we fit your team. No slides, just your
              questions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button color="primary">Book a call</Button>
              <Button variant="ghost">Email us</Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
`,
  "block-faq-grid": `import Link from "@/components/ui/link";

const FAQS = [
  { q: "Who is the course for?", a: "Developers with some JavaScript experience who want to build and ship full apps on their own." },
  { q: "How long do I have access?", a: "Forever, including every future update to the course material." },
  { q: "Is there a certificate?", a: "Yes. Finish the final project and you receive a certificate with a link employers can verify." },
  { q: "Can my employer pay?", a: "We issue invoices with your company details and accept bank transfer for team licenses." },
  { q: "What if it isn't for me?", a: "Ask for a refund within 30 days and you get every cent back, no questions asked." },
  { q: "Do I get help when stuck?", a: "Post in the community and a mentor answers within 24 hours on weekdays." },
];

export function BlockFaqGrid() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Before you enroll
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            The questions students ask us most, all in one place.
          </p>
        </div>

        <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {FAQS.map((faq) => (
            <div key={faq.q}>
              <dt className="font-semibold">{faq.q}</dt>
              <dd className="mt-2 text-pretty text-base-content/70">{faq.a}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-14 text-base-content/70">
          Something else?{" "}
          <Link href="#" color="primary" className="font-medium">
            Email the team
          </Link>
        </p>
      </div>
    </section>
  );
}
`,
  "block-faq-icons": `const FAQS = [
  { q: "Is my money insured?", a: "Deposits are protected up to €100,000 by the national deposit guarantee scheme.", icon: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" },
  { q: "Are there monthly fees?", a: "No. The standard account is free; you only pay for optional premium features.", icon: "M12 3v18M17 7H9.5a2.5 2.5 0 0 0 0 5h5a2.5 2.5 0 0 1 0 5H7" },
  { q: "How fast are transfers?", a: "Instant between accounts and within 10 seconds to most banks in Europe.", icon: "M13 3 5 14h6l-1 7 8-11h-6l1-7Z" },
  { q: "Can I use it abroad?", a: "Pay in 150 currencies at the real exchange rate with no card fees.", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z" },
  { q: "What if I lose my card?", a: "Freeze it in the app in one tap and order a new one, delivered in 3 days.", icon: "M3 7h18v10H3zM3 11h18" },
  { q: "How do I reach support?", a: "In-app chat, 24/7, with a real person and an average reply in 3 minutes.", icon: "M4 5h16v11H8l-4 4V5Z" },
];

export function BlockFaqIcons() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Banking questions, plainly answered
          </h2>
        </div>

        <dl className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FAQS.map((faq) => (
            <div key={faq.q} className="flex flex-col items-center text-center">
              <span className="grid size-12 place-items-center rounded-full bg-base-100 text-primary shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d={faq.icon} />
                </svg>
              </span>
              <dt className="mt-4 font-semibold">{faq.q}</dt>
              <dd className="mt-2 max-w-xs text-pretty text-base-content/70">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
`,
  "block-faq-split": `import { Accordion } from "@/components/ui/accordion";
import Button from "@/components/ui/button";

const FAQS = [
  { q: "How long does shipping take?", a: "Orders ship within one business day. Delivery takes 2–4 days in the EU and 5–8 days elsewhere." },
  { q: "What is your return policy?", a: "Return any unused item within 30 days for a full refund. Return shipping is free in the EU." },
  { q: "Are your materials sustainable?", a: "All fabrics are certified organic or recycled. We publish the full supplier list on our impact page." },
  { q: "Do you ship internationally?", a: "We ship to 46 countries. Duties are included in the price at checkout, so there are no surprises." },
  { q: "How do I find my size?", a: "Each product page has a size guide with measurements in cm and inches, plus notes on fit from our team." },
];

export function BlockFaqSplit() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Questions, answered
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Shipping, returns and sizing. Can&apos;t find what you need? Our team
            is here seven days a week.
          </p>
          <Button color="primary" className="mt-6">
            Chat with us
          </Button>
        </div>

        <Accordion className="-mt-2">
          {FAQS.map((faq) => (
            <Accordion.Item key={faq.q} icon="arrow" className="border-none shadow-sm">
              <Accordion.Trigger>{faq.q}</Accordion.Trigger>
              <Accordion.Content className="text-base text-base-content/70">{faq.a}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
`,
  "block-features-bento": `import { MockupBrowser } from "@/components/ui/mockup";
import Status from "@/components/ui/status";

export function BlockFeaturesBento() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Built for teams that ship every day
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Previews, checks and rollbacks for every change, without a single
            config file.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          <article className="flex flex-col overflow-hidden rounded-box bg-base-100 shadow-sm md:col-span-2 md:row-span-2">
            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-semibold">A preview for every pull request</h3>
              <p className="mt-2 max-w-md text-base-content/70">
                Each branch gets its own URL, so reviewers see the change
                instead of reading about it.
              </p>
            </div>
            <div className="mt-auto px-6 sm:px-8">
              <MockupBrowser className="rounded-b-none border-b-0 bg-base-200">
                <MockupBrowser.Toolbar url="fix-checkout.preview.app" className="text-sm" />
                <img
                  src="/images/blocks/ui-dashboard.svg"
                  alt=""
                  className="aspect-[16/8] w-full object-cover"
                />
              </MockupBrowser>
            </div>
          </article>

          <article className="rounded-box bg-base-100 p-6 shadow-sm">
            <p className="text-4xl font-bold tabular-nums">38s</p>
            <h3 className="mt-3 font-semibold">Median build time</h3>
            <p className="mt-1 text-sm text-base-content/70">
              Caching that remembers what didn&apos;t change.
            </p>
          </article>

          <article className="rounded-box bg-neutral p-6 text-neutral-content shadow-sm">
            <div className="flex gap-1" aria-hidden="true">
              <Status color="success" />
              <Status color="success" />
              <Status color="success" />
              <Status color="error" />
              <Status color="success" />
            </div>
            <h3 className="mt-4 font-semibold">One-click rollback</h3>
            <p className="mt-1 text-sm text-neutral-content/70">
              A bad deploy is one button away from the last good one.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
`,
  "block-features-cards": `import { Card } from "@/components/ui/card";
import Link from "@/components/ui/link";

const CARDS = [
  {
    title: "Book in two taps",
    description: "Pick a time that suits you; we confirm right away.",
    image: "/images/blocks/photo-green.svg",
  },
  {
    title: "Chefs you can talk to",
    description: "Ask about allergies or swaps before you order.",
    image: "/images/blocks/photo-warm.svg",
  },
  {
    title: "Delivered still warm",
    description: "Insulated boxes and routes planned around your door.",
    image: "/images/blocks/photo-rose.svg",
  },
];

export function BlockFeaturesCards() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Restaurant food, on your schedule
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            We work with 40 local kitchens. You choose the dish and the time.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <Card key={card.title} variant="border" className="border-base-300">
              <figure className="p-2 pb-0">
                <img
                  src={card.image}
                  alt=""
                  className="aspect-[4/3] w-full rounded-[calc(var(--radius-box)-0.5rem)] object-cover"
                />
              </figure>
              <Card.Body>
                <Card.Title>{card.title}</Card.Title>
                <p className="text-base-content/70">{card.description}</p>
                <Link href="#" color="primary" variant="hover" className="mt-2 text-sm font-medium">
                  Learn more
                </Link>
              </Card.Body>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
`,
  "block-features-list": `const ITEMS = [
  {
    title: "Draft in your own voice",
    description: "Write once; we keep your tone across every channel.",
    icon: "M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4",
  },
  {
    title: "Schedule a month ahead",
    description: "Drag posts onto a calendar and they go out on time.",
    icon: "M7 3v3m10-3v3M4 9h16M5 5h14v15H5V5Z",
  },
  {
    title: "Learn what works",
    description: "Weekly reports show which posts brought people back.",
    icon: "M4 19V9m6 10V5m6 14v-7m4 7H2",
  },
];

export function BlockFeaturesList() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <img
          src="/images/blocks/photo-violet.svg"
          alt="A team planning content around a table"
          className="aspect-[4/5] w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10 md:order-last"
        />

        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Plan, write and publish without switching tabs
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            One place for the whole content calendar, from first idea to the
            numbers after it goes live.
          </p>

          <ul className="mt-10 flex flex-col gap-8">
            {ITEMS.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-field bg-base-100 text-primary shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                </span>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-base-content/70">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
`,
  "block-features-split": `import Button from "@/components/ui/button";

export function BlockFeaturesSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="text-sm font-semibold text-primary">Reporting</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Reports your finance team will actually open
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Every number links back to the transaction behind it. Share a live
            report instead of exporting another spreadsheet.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <dt className="text-sm text-base-content/60">Faster month-end close</dt>
              <dd className="order-first text-3xl font-bold tabular-nums">3×</dd>
            </div>
            <div>
              <dt className="text-sm text-base-content/60">Hours saved per week</dt>
              <dd className="order-first text-3xl font-bold tabular-nums">11</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button color="primary">Try reporting</Button>
            <Button variant="link" className="px-0">
              See an example report
            </Button>
          </div>
        </div>

        <img
          src="/images/blocks/ui-dashboard-warm.svg"
          alt="A laptop on a desk showing charts"
          className="aspect-square w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
        />
      </div>
    </section>
  );
}
`,
  "block-features": `import type { ReactNode } from "react";

type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

const FEATURES: Feature[] = [
  {
    title: "Fast by default",
    description: "Static rendering and edge caching keep every page quick.",
    icon: <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />,
  },
  {
    title: "Secure sign-in",
    description: "Passkeys, magic links and SSO without extra setup.",
    icon: (
      <>
        <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Themeable",
    description: "Switch between every daisyUI theme with one attribute.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18" />
        <path d="M12 3a9 9 0 0 1 0 18" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    title: "Typed components",
    description: "Every prop is typed, so mistakes show up in your editor.",
    icon: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />,
  },
  {
    title: "Composable",
    description: "Small parts that fit together into larger layouts.",
    icon: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 13 9 5 9-5" />
      </>
    ),
  },
  {
    title: "Accessible",
    description: "Keyboard support and sensible ARIA attributes built in.",
    icon: (
      <>
        <circle cx="12" cy="5" r="1.5" />
        <path d="M5 9h14M12 9v5M9 21l3-7 3 7" />
      </>
    ),
  },
];

export function BlockFeatures() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">Why teams switch</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="mt-4 text-pretty text-base-content/70">
            A focused set of building blocks that stay out of your way.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-field bg-primary/10 text-primary">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                  aria-hidden="true"
                >
                  {feature.icon}
                </svg>
              </span>
              <div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm text-pretty text-base-content/70">
                  {feature.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-footer-centered": `import { Footer } from "@/components/ui/footer";
import Link from "@/components/ui/link";

const LINKS = ["About", "Blog", "Jobs", "Press", "Privacy", "Terms"];

const SOCIAL = [
  { label: "GitHub", path: "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" },
  { label: "LinkedIn", path: "M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3V9Zm6 0h3v1.7c.5-.9 1.7-1.9 3.5-1.9 3.6 0 4.5 2.2 4.5 5.3V21h-3v-6.2c0-1.5-.2-3.2-2.2-3.2s-2.8 1.5-2.8 3.2V21H9V9Z" },
  { label: "RSS feed", path: "M5 3a16 16 0 0 1 16 16h-3A13 13 0 0 0 5 6V3Zm0 6a10 10 0 0 1 10 10h-3a7 7 0 0 0-7-7V9Zm1.5 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" },
];

export function BlockFooterCentered() {
  return (
    <div className="w-full bg-base-200">
      <Footer center className="mx-auto max-w-6xl gap-8 px-6 py-14">
        <a href="#" className="flex items-center gap-2 text-lg font-bold">
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
          </svg>
          Orbit
        </a>
        <Footer.Nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {LINKS.map((link) => (
            <Link key={link} href="#" variant="hover">
              {link}
            </Link>
          ))}
        </Footer.Nav>
        <Footer.Nav aria-label="Social" className="flex gap-2">
          {SOCIAL.map((item) => (
            <Link key={item.label} href="#" aria-label={item.label} variant="hover" className="grid size-9 place-items-center rounded-field text-base-content/70 transition-colors duration-150 ease-out hover:bg-base-300 hover:text-base-content">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
                <path d={item.path} />
              </svg>
            </Link>
          ))}
        </Footer.Nav>
        <p className="text-sm text-base-content/60">© 2026 Orbit Labs. All rights reserved.</p>
      </Footer>
    </div>
  );
}
`,
  "block-footer-columns": `import { Footer } from "@/components/ui/footer";
import Link from "@/components/ui/link";

const COLUMNS = [
  { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { title: "Resources", links: ["Docs", "Guides", "Community", "Status"] },
];

export function BlockFooterColumns() {
  return (
    <div className="w-full bg-base-200">
      <Footer className="mx-auto max-w-6xl gap-y-10 px-6 py-14 sm:footer-horizontal">
        <Footer.Aside className="max-w-xs">
          <a href="#" className="flex items-center gap-2 text-lg font-bold">
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
              <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
            </svg>
            Lumen
          </a>
          <p className="mt-3 text-base-content/70">Project planning for teams who would rather be building.</p>
        </Footer.Aside>
        {COLUMNS.map((column) => (
          <Footer.Nav key={column.title} aria-label={column.title}>
            <Footer.Title>{column.title}</Footer.Title>
            {column.links.map((link) => (
              <Link key={link} href="#" variant="hover">
                {link}
              </Link>
            ))}
          </Footer.Nav>
        ))}
      </Footer>

      <div className="border-t border-base-300">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-base-content/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Lumen GmbH. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="#" variant="hover">Privacy</Link>
            <Link href="#" variant="hover">Terms</Link>
            <Link href="#" variant="hover">Cookies</Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
`,
  "block-footer-contact": `import { Footer } from "@/components/ui/footer";
import Link from "@/components/ui/link";
import Button from "@/components/ui/button";

const COLUMNS = [
  { title: "Treatments", links: ["Check-ups", "Cleaning", "Whitening", "Braces"] },
  { title: "Practice", links: ["Our dentists", "Prices", "Insurance", "Reviews"] },
];

const HOURS = [
  { days: "Mon–Thu", time: "8:00–19:00" },
  { days: "Fri", time: "8:00–16:00" },
  { days: "Sat", time: "9:00–13:00" },
];

export function BlockFooterContact() {
  return (
    <div className="w-full bg-base-200">
      <Footer className="mx-auto max-w-6xl gap-y-10 px-6 py-14 sm:footer-horizontal">
        <Footer.Aside className="max-w-xs">
          <a href="#" className="text-lg font-bold">
            Brightside Dental
          </a>
          <address className="mt-3 text-base-content/70 not-italic">
            Kastanienallee 12
            <br />
            10435 Berlin
          </address>
          <Link href="tel:+493012345678" variant="hover" className="mt-3 font-medium">
            +49 30 1234 5678
          </Link>
        </Footer.Aside>
        {COLUMNS.map((column) => (
          <Footer.Nav key={column.title} aria-label={column.title}>
            <Footer.Title>{column.title}</Footer.Title>
            {column.links.map((link) => (
              <Link key={link} href="#" variant="hover">
                {link}
              </Link>
            ))}
          </Footer.Nav>
        ))}
        <Footer.Nav aria-label="Opening hours">
          <Footer.Title>Opening hours</Footer.Title>
          <dl className="grid grid-cols-[auto_auto] gap-x-6 gap-y-1">
            {HOURS.map((row) => (
              <div key={row.days} className="contents">
                <dt className="text-base-content/70">{row.days}</dt>
                <dd className="tabular-nums">{row.time}</dd>
              </div>
            ))}
          </dl>
          <Button color="primary" size="sm" className="mt-3">
            Book online
          </Button>
        </Footer.Nav>
      </Footer>
      <p className="mx-auto max-w-6xl border-t border-base-300 px-6 py-6 text-sm text-base-content/60">
        © 2026 Brightside Dental. Imprint · Privacy
      </p>
    </div>
  );
}
`,
  "block-footer-newsletter": `"use client";

import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Footer } from "@/components/ui/footer";
import Link from "@/components/ui/link";

const COLUMNS = [
  { title: "Shop", links: ["New in", "Bestsellers", "Gift cards", "Sale"] },
  { title: "Help", links: ["Shipping", "Returns", "Size guide", "Contact"] },
  { title: "About", links: ["Our story", "Materials", "Stores", "Journal"] },
];

export function BlockFooterNewsletter() {
  return (
    <div className="w-full bg-base-100 px-6 pt-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 rounded-box bg-base-200 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Join the list</h2>
            <p className="mt-1 text-base-content/70">New drops and 10% off your first order.</p>
          </div>
          <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <Input id="footer-email" type="email" autoComplete="email" required placeholder="you@example.com" className="w-full" />
            <Button type="submit" color="primary">
              Subscribe
            </Button>
          </form>
        </div>

        <Footer className="gap-y-10 py-12 sm:footer-horizontal">
          <Footer.Aside>
            <a href="#" className="font-serif text-2xl font-semibold italic">
              Fieldnote
            </a>
            <p className="mt-2 max-w-60 text-base-content/70">Clothes made slowly, in small batches, in Porto.</p>
          </Footer.Aside>
          {COLUMNS.map((column) => (
            <Footer.Nav key={column.title} aria-label={column.title}>
              <Footer.Title>{column.title}</Footer.Title>
              {column.links.map((link) => (
                <Link key={link} href="#" variant="hover">
                  {link}
                </Link>
              ))}
            </Footer.Nav>
          ))}
        </Footer>

        <p className="border-t border-base-300 py-6 text-sm text-base-content/60">© 2026 Fieldnote. Made in Portugal.</p>
      </div>
    </div>
  );
}
`,
  "block-footer-wordmark": `import { Footer } from "@/components/ui/footer";
import Link from "@/components/ui/link";

const COLUMNS = [
  { title: "Studio", links: ["Work", "Services", "About", "Careers"] },
  { title: "Follow", links: ["Instagram", "Dribbble", "LinkedIn"] },
];

export function BlockFooterWordmark() {
  return (
    <div className="w-full overflow-hidden bg-neutral text-neutral-content">
      <div className="mx-auto max-w-6xl px-6 pt-14">
        <Footer className="gap-y-10 sm:footer-horizontal">
          <Footer.Aside className="max-w-sm">
            <p className="text-2xl font-semibold tracking-tight text-balance">Have a project in mind? Let&apos;s make it real.</p>
            <Link href="mailto:hello@oakandash.example" variant="hover" className="mt-4 text-lg text-neutral-content/80">
              hello@oakandash.example
            </Link>
          </Footer.Aside>
          {COLUMNS.map((column) => (
            <Footer.Nav key={column.title} aria-label={column.title}>
              <Footer.Title className="opacity-60">{column.title}</Footer.Title>
              {column.links.map((link) => (
                <Link key={link} href="#" variant="hover">
                  {link}
                </Link>
              ))}
            </Footer.Nav>
          ))}
        </Footer>

        <div className="mt-14 flex flex-wrap justify-between gap-2 text-sm text-neutral-content/60">
          <p>© 2026 Oak&amp;Ash Studio</p>
          <p>Copenhagen · Lisbon</p>
        </div>
        <p
          aria-hidden="true"
          className="mt-4 -mb-[0.2em] text-[clamp(4rem,19vw,14rem)] leading-none font-black tracking-tighter uppercase select-none"
        >
          Oak&amp;Ash
        </p>
      </div>
    </div>
  );
}
`,
  "block-hero-collage": `import Button from "@/components/ui/button";

const LEFT = [
  { src: "/images/blocks/photo-cool.svg", className: "top-[8%] -left-[6%] -rotate-6" },
  { src: "/images/blocks/photo-warm.svg", className: "top-[40%] left-[4%] rotate-3" },
  { src: "/images/blocks/photo-green.svg", className: "bottom-[6%] -left-[2%] -rotate-3" },
];

const RIGHT = [
  { src: "/images/blocks/photo-rose.svg", className: "top-[6%] -right-[4%] rotate-6" },
  { src: "/images/blocks/photo-violet.svg", className: "top-[38%] right-[3%] -rotate-3" },
  { src: "/images/blocks/photo-neutral.svg", className: "bottom-[8%] -right-[6%] rotate-2" },
];

const IMAGE =
  "absolute aspect-[4/3] w-[22%] max-w-64 rounded-box object-cover shadow-lg outline-1 -outline-offset-1 outline-base-content/10";

export function BlockHeroCollage() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-base-200 px-6 py-16 sm:py-24 lg:py-40">
      <div aria-hidden="true" className="hidden lg:block">
        {[...LEFT, ...RIGHT].map((image) => (
          <img key={image.src} src={image.src} alt="" className={\`\${IMAGE} \${image.className}\`} />
        ))}
      </div>

      <div className="relative mx-auto flex max-w-lg flex-col items-center text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
          Every trip your friends loved, in one place
        </h1>
        <p className="mt-5 text-lg text-pretty text-base-content/70">
          Save the places people you trust have been to. Plan your next trip
          from real photos, not ads.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button color="primary">Start a trip board</Button>
          <Button variant="ghost">Browse boards</Button>
        </div>
      </div>

      <div className="mt-12 flex gap-3 overflow-x-auto pb-2 lg:hidden" aria-hidden="true">
        {[...LEFT, ...RIGHT].map((image) => (
          <img
            key={image.src}
            src={image.src}
            alt=""
            className="aspect-[4/3] w-[42%] shrink-0 rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10 sm:w-[30%]"
          />
        ))}
      </div>
    </section>
  );
}
`,
  "block-hero-newsletter": `"use client";

import { Avatar } from "@/components/ui/avatar";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "@/components/ui/link";

const MEMBERS = [
  "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp",
  "https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp",
  "https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp",
];

export function BlockHeroNewsletter() {
  return (
    <section className="w-full bg-base-100">
      <div className="px-6 pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            The weekly letter for people who build interfaces
          </h1>
          <p className="mt-5 text-lg text-pretty text-base-content/70">
            One short email every Friday with patterns, teardowns and the
            components we shipped that week. Read in five minutes.
          </p>

          <form
            className="mt-8 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-[1fr_max-content]"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <Input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className="w-full"
            />
            <Button type="submit" color="primary">
              Subscribe
            </Button>
          </form>
          <p className="mt-3 text-sm text-base-content/60">
            By subscribing you agree to our{" "}
            <Link href="#">
              terms
            </Link>
            . Unsubscribe anytime.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <Avatar.Group className="-space-x-3!">
              {MEMBERS.map((src) => (
                <Avatar key={src} src={src} alt="" size="xs" />
              ))}
            </Avatar.Group>
            <p className="text-sm text-base-content/70">
              Read by <span className="font-semibold text-base-content tabular-nums">8,400+</span>{" "}
              designers and engineers
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
        <img
          src="/images/blocks/ui-dashboard.svg"
          alt="A desk with a laptop showing a design file"
          className="aspect-video w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
        />
      </div>
    </section>
  );
}
`,
  "block-hero-overlap": `import Button from "@/components/ui/button";

const POINTS = [
  "Fresh produce from farms within 80 km",
  "Delivered the morning after harvest",
  "Pause or skip any week",
];

export function BlockHeroOverlap() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Seasonal boxes straight from local farms
          </h1>
          <p className="mt-5 text-lg text-pretty text-base-content/70">
            Pick a box size once. Every week we fill it with what is ripe right
            now, and bring it to your door.
          </p>

          <ul className="mt-6 flex flex-col gap-2">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 size-5 shrink-0 text-success"
                  aria-hidden="true"
                >
                  <path d="m5 12 5 5L20 7" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button color="primary">Choose a box</Button>
            <Button variant="outline">How it works</Button>
          </div>
        </div>

        <div className="relative pb-10">
          <img
            src="/images/blocks/photo-green.svg"
            alt="Crates of vegetables at a farm market"
            className="aspect-[2/3] w-[70%] rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
          />
          <img
            src="/images/blocks/photo-warm.svg"
            alt="A fresh salad bowl"
            className="absolute top-[12%] right-0 aspect-square w-1/2 rounded-box object-cover shadow-xl ring-4 ring-base-200"
          />
          <div className="absolute bottom-0 left-[45%] rounded-box bg-base-100 px-4 py-3 shadow-lg">
            <p className="text-2xl font-bold tabular-nums">4.9/5</p>
            <p className="text-sm text-base-content/70">from 3,200 reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
`,
  "block-hero-overlay": `import Button from "@/components/ui/button";

export function BlockHeroOverlay() {
  return (
    <section className="w-full bg-base-100 p-3 sm:p-6">
      <div className="relative isolate flex min-h-[36rem] flex-col justify-end overflow-hidden rounded-box sm:justify-center">
        <img
          src="/images/blocks/photo-dark.svg"
          alt=""
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-neutral/90 via-neutral/60 to-neutral/30 sm:bg-gradient-to-r" />

        <div className="max-w-lg px-6 py-12 text-neutral-content sm:px-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Film your next campaign in one afternoon
          </h1>
          <p className="mt-5 text-lg text-pretty text-neutral-content/80">
            A full crew, studio and edit suite you can book by the hour. Bring
            the idea; leave with the cut.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button color="primary">Book the studio</Button>
            <Button
              variant="outline"
              className="border-neutral-content/40 text-neutral-content hover:border-neutral-content hover:bg-neutral-content/10"
            >
              View rates
            </Button>
          </div>
        </div>

        <a
          href="#"
          className="group absolute right-6 bottom-6 hidden w-56 rounded-[calc(var(--radius-box)+0.375rem)] bg-neutral-content/15 p-1.5 backdrop-blur-md md:block lg:w-64"
        >
          <span className="relative block overflow-hidden rounded-box">
            <img
              src="/images/blocks/ui-dashboard.svg"
              alt=""
              className="aspect-video w-full object-cover"
            />
            <span className="absolute inset-0 grid place-items-center bg-neutral/30">
              <span className="grid size-12 place-items-center rounded-full bg-neutral-content text-neutral transition-[scale] duration-150 ease-out group-hover:scale-105 group-active:scale-[0.96]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-0.5 size-5"
                  aria-hidden="true"
                >
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
            </span>
          </span>
          <span className="block px-2 pt-2 pb-1 text-sm font-medium text-neutral-content">
            Watch the 2-minute studio tour
          </span>
        </a>
      </div>
    </section>
  );
}
`,
  "block-hero-showcase": `import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";

export function BlockHeroShowcase() {
  return (
    <section className="w-full bg-base-100">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Badge variant="outline" size="sm">
              Studio 2026
            </Badge>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Spaces designed around the way your team works
            </h1>
          </div>
          <div>
            <p className="text-lg text-pretty text-base-content/70">
              We plan, furnish and run offices for teams of 10 to 500. Tell us
              how you work and we hand you the keys in eight weeks.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button color="primary">Book a visit</Button>
              <Button variant="ghost">See our projects</Button>
            </div>
          </div>
        </div>
      </div>

      <img
        src="/images/blocks/photo-wide.svg"
        alt="A bright open office with plants and long shared tables"
        className="aspect-video w-full object-cover lg:aspect-[21/9]"
      />
    </section>
  );
}
`,
  "block-hero": `"use client";

import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Join from "@/components/ui/join";

const STATS = [
  { value: "12k+", label: "Teams shipping" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9/5", label: "Average rating" },
];

export function BlockHero() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Badge color="primary" variant="soft" size="sm">
          New: v2 is out
        </Badge>

        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
          Launch your product in days, not months
        </h1>
        <p className="mt-4 max-w-xl text-lg text-pretty text-base-content/70">
          Everything you need to go from idea to paying customers. Auth,
          billing and analytics are ready on day one.
        </p>

        <form
          className="mt-8 w-full max-w-md"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="hero-email" className="sr-only">
            Email address
          </label>
          <Join className="w-full">
            <Input
              id="hero-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className="join-item w-full"
            />
            <Button type="submit" color="primary" className="join-item">
              Get early access
            </Button>
          </Join>
        </form>
        <p className="mt-3 text-sm text-base-content/60">
          Free for 14 days. No credit card required.
        </p>

        <dl className="mt-12 grid w-full grid-cols-3 gap-4 border-t border-base-300 pt-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="text-sm text-base-content/60">{stat.label}</dt>
              <dd className="order-first text-2xl font-bold tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
`,
  "block-logos-grid": `const LOGOS = [
  { name: "Northwind", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5Z" },
  { name: "Kestrel", icon: "M3 12h18M12 3l9 9-9 9" },
  { name: "Halcyon", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10" },
  { name: "Vertex", icon: "M12 3 21 20H3L12 3Z" },
  { name: "Meridian", icon: "M3 12h18M12 3v18" },
  { name: "Quanta", icon: "M5 5h14v14H5z" },
  { name: "Lattice", icon: "M4 4h16v16H4zM4 12h16M12 4v16" },
  { name: "Ember", icon: "M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-4 2-6 5-10Z" },
];

export function BlockLogosGrid() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mx-auto max-w-xl text-center text-2xl font-bold tracking-tight text-balance sm:text-3xl">
          The tools behind teams you already know
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {LOGOS.map((logo) => (
            <li
              key={logo.name}
              className="flex h-24 items-center justify-center gap-2 rounded-box bg-base-200 text-base-content/70"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-6" aria-hidden="true">
                <path d={logo.icon} />
              </svg>
              <span className="text-lg font-semibold tracking-tight">{logo.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-logos-marquee": `const LOGOS = [
  { name: "Northwind", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5Z" },
  { name: "Kestrel", icon: "M3 12h18M12 3l9 9-9 9" },
  { name: "Halcyon", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10" },
  { name: "Vertex", icon: "M12 3 21 20H3L12 3Z" },
  { name: "Meridian", icon: "M3 12h18M12 3v18" },
  { name: "Quanta", icon: "M5 5h14v14H5z" },
  { name: "Lattice", icon: "M4 4h16v16H4zM4 12h16M12 4v16" },
  { name: "Ember", icon: "M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-4 2-6 5-10Z" },
];

function LogoList({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 animate-[logos-marquee_40s_linear_infinite] items-center gap-14 pe-14 motion-reduce:animate-none"
    >
      {LOGOS.map((logo) => (
        <li key={logo.name} className="flex items-center gap-2 text-base-content/60">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-6" aria-hidden="true">
            <path d={logo.icon} />
          </svg>
          <span className="text-lg font-semibold tracking-tight whitespace-nowrap">{logo.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function BlockLogosMarquee() {
  return (
    <section className="w-full bg-base-200 py-12 sm:py-16">
      <style>{\`@keyframes logos-marquee { to { transform: translateX(-100%); } }\`}</style>
      <div className="mx-auto max-w-6xl px-6 sm:flex sm:items-center sm:gap-10">
        <p className="shrink-0 text-sm font-medium text-base-content/70 sm:max-w-40">
          Powering 2,000+ product teams
        </p>
        <div className="mt-6 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:mt-0 [&:hover_ul]:[animation-play-state:paused]">
          <LogoList />
          <LogoList hidden />
        </div>
      </div>
    </section>
  );
}
`,
  "block-logos-results": `import Link from "@/components/ui/link";

const RESULTS = [
  { name: "Northwind", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5Z", value: "+32%", label: "trial to paid" },
  { name: "Kestrel", icon: "M3 12h18M12 3l9 9-9 9", value: "−41%", label: "support tickets" },
  { name: "Halcyon", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10", value: "2.4×", label: "faster onboarding" },
  { name: "Vertex", icon: "M12 3 21 20H3L12 3Z", value: "$1.2M", label: "saved per year" },
];

export function BlockLogosResults() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-lg text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Results our customers report
          </h2>
          <Link href="#" variant="hover" className="text-sm font-medium">
            All case studies
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RESULTS.map((item) => (
            <li key={item.name}>
              <a
                href="#"
                className="flex h-full flex-col rounded-box bg-base-100 p-6 shadow-sm transition-shadow duration-150 ease-out hover:shadow-md"
              >
                <span className="flex items-center gap-2 text-base-content/70">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-5" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                  <span className="font-semibold tracking-tight">{item.name}</span>
                </span>
                <span className="mt-10 text-4xl font-bold tabular-nums">{item.value}</span>
                <span className="mt-1 text-sm text-base-content/70">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-logos-row": `const LOGOS = [
  { name: "Northwind", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5Z" },
  { name: "Kestrel", icon: "M3 12h18M12 3l9 9-9 9" },
  { name: "Halcyon", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10" },
  { name: "Vertex", icon: "M12 3 21 20H3L12 3Z" },
  { name: "Meridian", icon: "M3 12h18M12 3v18" },
  { name: "Quanta", icon: "M5 5h14v14H5z" },
];

export function BlockLogosRow() {
  return (
    <section className="w-full bg-base-100 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-medium text-base-content/60">
          Trusted by more than 2,000 teams, from startups to public companies
        </p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {LOGOS.map((logo) => (
            <li key={logo.name} className="flex items-center gap-2 text-base-content/60">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-6" aria-hidden="true">
                <path d={logo.icon} />
              </svg>
              <span className="text-lg font-semibold tracking-tight">{logo.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-logos-split": `import Button from "@/components/ui/button";

const LOGOS = [
  { name: "Northwind", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5Z" },
  { name: "Kestrel", icon: "M3 12h18M12 3l9 9-9 9" },
  { name: "Halcyon", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10" },
  { name: "Vertex", icon: "M12 3 21 20H3L12 3Z" },
  { name: "Meridian", icon: "M3 12h18M12 3v18" },
  { name: "Quanta", icon: "M5 5h14v14H5z" },
];

export function BlockLogosSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Teams switch to us and stay
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            97% of customers renew after their first year. Read how they moved
            over in a weekend.
          </p>
          <Button variant="outline" className="mt-6">
            Read customer stories
          </Button>
        </div>

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-box bg-base-300 outline-1 outline-base-300 sm:grid-cols-3">
          {LOGOS.map((logo) => (
            <li
              key={logo.name}
              className="flex h-28 items-center justify-center gap-2 bg-base-100 text-base-content/70"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-6" aria-hidden="true">
                <path d={logo.icon} />
              </svg>
              <span className="text-lg font-semibold tracking-tight">{logo.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-navbar-centered": `import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import { Dropdown } from "@/components/ui/dropdown";
import { Menu } from "@/components/ui/menu";
import { Navbar } from "@/components/ui/navbar";

const LINKS = [
  { label: "Features", href: "#" },
  { label: "Integrations", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Changelog", href: "#", badge: "New" },
];

export function BlockNavbarCentered() {
  return (
    <div className="min-h-80 w-full bg-base-200">
      <header className="border-b border-base-300 bg-base-100">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start>
            <Dropdown className="lg:hidden">
              <Button variant="ghost" shape="square" aria-label="Open menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-5" aria-hidden="true">
                  <path d="M4 7h16M4 12h10M4 17h16" />
                </svg>
              </Button>
              <Dropdown.Content className="mt-3 w-56">
                {LINKS.map((link) => (
                  <Dropdown.Item key={link.label} href={link.href}>
                    {link.label}
                  </Dropdown.Item>
                ))}
              </Dropdown.Content>
            </Dropdown>
            <a href="#" className="flex items-center gap-2 px-2 text-lg font-bold">
              <span className="grid size-7 place-items-center rounded-field bg-primary text-sm text-primary-content">
                L
              </span>
              Lumen
            </a>
          </Navbar.Start>

          <Navbar.Center className="hidden lg:flex">
            <nav aria-label="Main">
              <Menu direction="horizontal" className="gap-1">
                {LINKS.map((link) => (
                  <Menu.Item key={link.label}>
                    <a href={link.href}>
                      {link.label}
                      {link.badge && (
                        <Badge color="primary" variant="soft" size="xs">
                          {link.badge}
                        </Badge>
                      )}
                    </a>
                  </Menu.Item>
                ))}
              </Menu>
            </nav>
          </Navbar.Center>

          <Navbar.End className="gap-2">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button color="primary" size="sm">
              Sign up
            </Button>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
`,
  "block-navbar-hamburger": `import Button from "@/components/ui/button";
import { Dropdown } from "@/components/ui/dropdown";
import { Navbar } from "@/components/ui/navbar";

const LINKS = [
  { label: "Work", description: "Selected projects" },
  { label: "Services", description: "What we do" },
  { label: "Studio", description: "The people" },
  { label: "Contact", description: "Start a project" },
];

export function BlockNavbarHamburger() {
  return (
    <div className="min-h-96 w-full bg-base-200">
      <header className="bg-base-100">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start>
            <a href="#" className="px-2 text-lg font-black tracking-tight uppercase">
              Oak&amp;Ash
            </a>
          </Navbar.Start>

          <Navbar.End className="gap-2">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex">
              Let&apos;s talk
            </Button>
            <Dropdown align="end">
              <Button variant="ghost" className="gap-2">
                Menu
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-5" aria-hidden="true">
                  <path d="M4 9h16M4 15h16" />
                </svg>
              </Button>
              <Dropdown.Content className="mt-3 w-72 p-3">
                {LINKS.map((link) => (
                  <Dropdown.Item key={link.label} href="#" className="[&>a]:flex [&>a]:flex-col [&>a]:items-start [&>a]:gap-0 [&>a]:py-2">
                    <span className="text-lg font-semibold">{link.label}</span>
                    <span className="text-sm text-base-content/60">{link.description}</span>
                  </Dropdown.Item>
                ))}
              </Dropdown.Content>
            </Dropdown>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
`,
  "block-navbar-mega": `import Button from "@/components/ui/button";
import { Dropdown } from "@/components/ui/dropdown";
import { Menu } from "@/components/ui/menu";
import { Navbar } from "@/components/ui/navbar";

const PRODUCTS = [
  { title: "Analytics", description: "See what your users do", icon: "M4 19V9m6 10V5m6 14v-7m4 7H2" },
  { title: "Automations", description: "Run work while you sleep", icon: "M13 3 5 14h6l-1 7 8-11h-6l1-7Z" },
  { title: "Security", description: "SSO, audit logs and roles", icon: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" },
  { title: "Integrations", description: "Connect 120+ tools", icon: "M9 4v4m6-4v4M7 8h10v4a5 5 0 0 1-10 0V8Zm5 9v3" },
];

export function BlockNavbarMega() {
  return (
    <div className="min-h-[28rem] w-full bg-base-200">
      <header className="bg-base-100 shadow-sm">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start className="gap-4">
            <a href="#" className="flex items-center gap-2 px-2 text-lg font-bold">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
              </svg>
              Orbit
            </a>

            <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
              <Dropdown>
                <Button variant="ghost" size="sm" className="gap-1 font-normal">
                  Product
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-4" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Button>
                <Dropdown.Content className="z-10 mt-3 grid w-[34rem] grid-cols-2 gap-1 p-2 shadow-lg">
                  {PRODUCTS.map((item) => (
                    <Dropdown.Item key={item.title} href="#" className="[&>a]:items-start [&>a]:gap-3 [&>a]:py-2.5">
                      <span className="grid size-9 shrink-0 place-items-center rounded-field bg-base-200">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                          <path d={item.icon} />
                        </svg>
                      </span>
                      <span>
                        <span className="block font-medium">{item.title}</span>
                        <span className="block text-sm text-base-content/60">{item.description}</span>
                      </span>
                    </Dropdown.Item>
                  ))}
                  <Dropdown.Item href="#" className="col-span-2 mt-1 [&>a]:justify-between [&>a]:bg-base-200 [&>a]:py-3">
                    <span>
                      <span className="block font-medium">What&apos;s new in Orbit 3</span>
                      <span className="block text-sm text-base-content/60">Read the release notes</span>
                    </span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4 rtl:rotate-180" aria-hidden="true">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </Dropdown.Item>
                </Dropdown.Content>
              </Dropdown>
              <Menu direction="horizontal" size="sm" className="gap-1 p-0">
                <Menu.Item>
                  <a href="#">Customers</a>
                </Menu.Item>
                <Menu.Item>
                  <a href="#">Pricing</a>
                </Menu.Item>
              </Menu>
            </nav>
          </Navbar.Start>

          <Navbar.End className="gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
              Log in
            </Button>
            <Button color="primary" size="sm">
              Start free
            </Button>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
`,
  "block-navbar-simple": `import Button from "@/components/ui/button";
import { Dropdown } from "@/components/ui/dropdown";
import { Menu } from "@/components/ui/menu";
import { Navbar } from "@/components/ui/navbar";

const LINKS = ["Product", "Pricing", "Customers", "Docs"];

export function BlockNavbarSimple() {
  return (
    <div className="min-h-80 w-full bg-base-200">
      <header className="bg-base-100 shadow-sm">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start>
            <a href="#" className="flex items-center gap-2 px-2 text-lg font-bold">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
                <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
              </svg>
              Lumen
            </a>
          </Navbar.Start>

          <Navbar.End className="gap-2">
            <nav aria-label="Main" className="hidden md:block">
              <Menu direction="horizontal" className="gap-1">
                {LINKS.map((link) => (
                  <Menu.Item key={link}>
                    <a href="#">{link}</a>
                  </Menu.Item>
                ))}
              </Menu>
            </nav>
            <Button color="primary" size="sm" className="hidden sm:inline-flex">
              Get started
            </Button>

            <Dropdown align="end" className="md:hidden">
              <Button variant="ghost" shape="square" aria-label="Open menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-5" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </Button>
              <Dropdown.Content className="mt-3 w-56">
                {LINKS.map((link) => (
                  <Dropdown.Item key={link} href="#">
                    {link}
                  </Dropdown.Item>
                ))}
                <Dropdown.Item anchor={false}>
                  <Button color="primary" size="sm" className="mt-2 sm:hidden">
                    Get started
                  </Button>
                </Dropdown.Item>
              </Dropdown.Content>
            </Dropdown>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
`,
  "block-navbar-split": `import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import { Dropdown } from "@/components/ui/dropdown";
import { Indicator } from "@/components/ui/indicator";
import { Menu } from "@/components/ui/menu";
import { Navbar } from "@/components/ui/navbar";

const LINKS = ["Shop", "Collections", "Journal", "About"];

export function BlockNavbarSplit() {
  return (
    <div className="min-h-80 w-full bg-base-200">
      <header className="bg-base-100">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start>
            <Dropdown className="md:hidden">
              <Button variant="ghost" shape="square" aria-label="Open menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-5" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </Button>
              <Dropdown.Content className="mt-3">
                {LINKS.map((link) => (
                  <Dropdown.Item key={link} href="#">
                    {link}
                  </Dropdown.Item>
                ))}
              </Dropdown.Content>
            </Dropdown>
            <nav aria-label="Main" className="hidden md:block">
              <Menu direction="horizontal" className="gap-1 px-0">
                {LINKS.map((link) => (
                  <Menu.Item key={link}>
                    <a href="#">{link}</a>
                  </Menu.Item>
                ))}
              </Menu>
            </nav>
          </Navbar.Start>

          <Navbar.Center>
            <a href="#" className="font-serif text-2xl font-semibold tracking-tight italic">
              Fieldnote
            </a>
          </Navbar.Center>

          <Navbar.End className="gap-1">
            <Button variant="ghost" shape="square" aria-label="Search" className="hidden sm:inline-flex">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" className="size-5" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </Button>
            <Indicator>
              <Indicator.Item>
                <Badge color="primary" size="xs" className="tabular-nums">
                  2
                </Badge>
              </Indicator.Item>
              <Button variant="ghost" shape="square" aria-label="Cart, 2 items">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d="M6 7h12l-1 13H7L6 7Z" />
                  <path d="M9 7a3 3 0 0 1 6 0" />
                </svg>
              </Button>
            </Indicator>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
`,
  "block-pricing-comparison": `import Button from "@/components/ui/button";
import Table from "@/components/ui/table";

const PLANS = [
  { name: "Starter", price: "$0" },
  { name: "Pro", price: "$24" },
  { name: "Scale", price: "$96" },
];

const ROWS: { feature: string; values: (string | boolean)[] }[] = [
  { feature: "Projects", values: ["3", "Unlimited", "Unlimited"] },
  { feature: "Team members", values: ["2", "15", "Unlimited"] },
  { feature: "Storage", values: ["1 GB", "100 GB", "1 TB"] },
  { feature: "Custom domains", values: [false, true, true] },
  { feature: "Audit log", values: [false, false, true] },
  { feature: "SAML single sign-on", values: [false, false, true] },
  { feature: "Support", values: ["Community", "Email", "Dedicated"] },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mx-auto size-5 text-success" role="img" aria-label="Included">
        <path d="m5 12 5 5L20 7" />
      </svg>
    );
  }
  if (value === false) {
    return (
      <span className="text-base-content/30" aria-label="Not included">
        —
      </span>
    );
  }
  return <span>{value}</span>;
}

export function BlockPricingComparison() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Compare plans
        </h2>

        <Table bordered wrapperClassName="mt-12" className="text-center">
          <thead>
            <tr>
              <th className="text-start">
                <span className="sr-only">Feature</span>
              </th>
              {PLANS.map((plan) => (
                <th key={plan.name} scope="col" className="align-bottom">
                  <span className="block text-base font-semibold text-base-content">{plan.name}</span>
                  <span className="mt-1 block text-2xl font-bold text-base-content tabular-nums">
                    {plan.price}
                    <span className="text-sm font-normal text-base-content/60"> /mo</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.feature}>
                <th scope="row" className="text-start font-medium">
                  {row.feature}
                </th>
                {row.values.map((value, index) => (
                  <td key={PLANS[index].name}>
                    <Cell value={value} />
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td />
              {PLANS.map((plan) => (
                <td key={plan.name}>
                  <Button size="sm" color={plan.name === "Pro" ? "primary" : undefined} variant={plan.name === "Pro" ? undefined : "outline"}>
                    Choose {plan.name}
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </Table>
      </div>
    </section>
  );
}
`,
  "block-pricing-single": `import Button from "@/components/ui/button";

const INCLUDED = [
  "Every feature, no tiers",
  "Unlimited projects and guests",
  "10 GB storage per person",
  "Daily backups for 90 days",
  "SSO and two-factor sign-in",
  "Support from real people",
];

export function BlockPricingSingle() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            One plan. Everything included.
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            No feature gates and no sales call. Pay per person and add or remove
            seats any time.
          </p>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-box border border-base-300 md:grid-cols-[3fr_2fr]">
          <div className="p-6 sm:p-10">
            <h3 className="text-xl font-semibold">What you get</h3>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center bg-base-200 p-6 text-center sm:p-10">
            <p className="text-sm font-medium text-base-content/70">Per person, per month</p>
            <p className="mt-4 text-6xl font-bold tracking-tight tabular-nums">$12</p>
            <p className="mt-2 text-sm text-base-content/60">Billed yearly, or $15 monthly</p>
            <Button color="primary" block className="mt-8">
              Start 30-day trial
            </Button>
            <p className="mt-3 text-xs text-base-content/60">No card needed for the trial.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
`,
  "block-pricing-toggle": `"use client";

import { useState } from "react";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Toggle from "@/components/ui/toggle";

const PLANS = [
  { name: "Solo", monthly: 9, yearly: 7, description: "For freelancers getting organised.", features: ["1 user", "10 projects", "Email support"] },
  { name: "Team", monthly: 29, yearly: 23, description: "For small teams that share work.", features: ["Up to 10 users", "Unlimited projects", "Shared calendars", "Priority support"], featured: true },
  { name: "Company", monthly: 79, yearly: 63, description: "For larger teams with admins.", features: ["Unlimited users", "SSO and audit log", "Custom roles", "Dedicated manager"] },
];

export function BlockPricingToggle() {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Simple pricing that grows with you
          </h2>
          <div className="mt-6 inline-flex items-center gap-3 text-sm">
            <label htmlFor="pricing-period" className={yearly ? "text-base-content/60" : "font-semibold"}>
              Monthly
            </label>
            <Toggle
              id="pricing-period"
              color="primary"
              checked={yearly}
              onChange={(event) => setYearly(event.target.checked)}
              aria-label="Bill yearly"
            />
            <span className={yearly ? "font-semibold" : "text-base-content/60"}>Yearly</span>
            <Badge color="success" variant="soft" size="sm">
              Save 20%
            </Badge>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 lg:grid-cols-3 lg:items-center">
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={\`flex flex-col rounded-box p-6 sm:p-8 \${plan.featured ? "bg-neutral text-neutral-content shadow-xl lg:py-12" : "bg-base-100 shadow-sm"}\`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                {plan.featured && (
                  <Badge color="primary" size="sm">
                    Most popular
                  </Badge>
                )}
              </div>
              <p className="mt-2 text-sm opacity-70">{plan.description}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight tabular-nums">
                  \${yearly ? plan.yearly : plan.monthly}
                </span>
                <span className="text-sm opacity-70">/ user / month</span>
              </p>
              <p className="mt-1 text-sm opacity-60">{yearly ? "Billed yearly" : "Billed monthly"}</p>

              <ul className="mt-8 flex flex-col gap-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 text-success" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button color={plan.featured ? "primary" : undefined} variant={plan.featured ? undefined : "outline"} block className="mt-8">
                Start with {plan.name}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-pricing-two": `import Button from "@/components/ui/button";

const PLANS = [
  {
    name: "Personal",
    price: "$0",
    period: "free forever",
    description: "Everything you need to track your own habits.",
    features: ["Unlimited habits", "Streaks and reminders", "Sync on 2 devices"],
  },
  {
    name: "Plus",
    price: "$4",
    period: "per month",
    description: "For people who want the full picture.",
    features: ["Everything in Personal", "Yearly insights", "Unlimited devices", "Export to CSV"],
    featured: true,
  },
];

export function BlockPricingTwo() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Start free, upgrade when it sticks
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Most people stay on the free plan. That is fine with us.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={\`flex flex-col rounded-box bg-base-100 p-6 shadow-sm sm:p-8 \${plan.featured ? "ring-2 ring-primary" : ""}\`}
            >
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm text-base-content/70">{plan.description}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-bold tracking-tight tabular-nums">{plan.price}</span>
                <span className="text-sm text-base-content/60">{plan.period}</span>
              </p>
              <ul className="mt-8 flex grow flex-col gap-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 text-primary" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button color={plan.featured ? "primary" : undefined} variant={plan.featured ? undefined : "outline"} block className="mt-8">
                {plan.featured ? "Get Plus" : "Download free"}
              </Button>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-box bg-base-100 p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-semibold">Coaching a team or a class?</h3>
            <p className="mt-1 text-sm text-base-content/70">Group plans start at 10 people with a shared dashboard.</p>
          </div>
          <Button variant="ghost" className="shrink-0">
            See group plans
          </Button>
        </div>
      </div>
    </section>
  );
}
`,
  "block-pricing": `import Badge from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";

type Plan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    description: "For side projects and trying things out.",
    features: ["1 project", "Community support", "Basic analytics"],
    cta: "Start for free",
  },
  {
    name: "Pro",
    price: "$19",
    description: "For growing products with real users.",
    features: [
      "Unlimited projects",
      "Email support",
      "Advanced analytics",
      "Custom domains",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Team",
    price: "$49",
    description: "For teams that need control and scale.",
    features: [
      "Everything in Pro",
      "Roles and permissions",
      "Audit log",
      "Priority support",
    ],
    cta: "Contact sales",
  },
];

export function BlockPricing() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Simple pricing that grows with you
          </h2>
          <p className="mt-4 text-pretty text-base-content/70">
            Start free. Upgrade when you need more.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              variant="border"
              className={
                plan.featured
                  ? "border-primary shadow-lg md:-mt-2"
                  : "border-base-300"
              }
            >
              <Card.Body className="gap-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    {plan.featured && (
                      <Badge color="primary" size="sm">
                        Most popular
                      </Badge>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-base-content/70">
                    {plan.description}
                  </p>
                </div>

                <p className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-sm text-base-content/60">/ month</span>
                </p>

                <ul className="space-y-2 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4 shrink-0 text-success"
                        aria-hidden="true"
                      >
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  block
                  color={plan.featured ? "primary" : "default"}
                  variant={plan.featured ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </Card.Body>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
`,
  "block-stats-cards": `const STATS = [
  {
    value: "87%",
    label: "of teams cut meeting time in the first month",
    className: "bg-base-100",
  },
  {
    value: "6.5h",
    label: "given back to each person every week",
    className: "bg-primary text-primary-content",
  },
  {
    value: "1,900",
    label: "companies run their week with us",
    className: "bg-neutral text-neutral-content",
  },
];

export function BlockStatsCards() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Fewer meetings, more finished work
        </h2>

        <dl className="mt-12 grid gap-4 md:grid-cols-3">
          {STATS.map((stat) => (
            <div
              key={stat.value}
              className={\`flex min-h-56 flex-col justify-between rounded-box p-6 shadow-sm sm:p-8 \${stat.className}\`}
            >
              <dt className="max-w-56 text-lg text-pretty opacity-80">{stat.label}</dt>
              <dd className="order-first text-6xl font-bold tracking-tight tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
`,
  "block-stats-image": `const STATS = [
  { value: "120 ha", label: "of farmland restored" },
  { value: "48", label: "families farming with us" },
  { value: "0", label: "synthetic pesticides used" },
];

export function BlockStatsImage() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="relative">
          <img
            src="/images/blocks/photo-green.svg"
            alt="Fresh vegetables at a market stall"
            className="aspect-[4/5] w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
          />
          <div className="absolute start-4 bottom-4 rounded-box bg-base-100/90 px-5 py-4 shadow-lg backdrop-blur">
            <p className="text-3xl font-bold tabular-nums">2,400 t</p>
            <p className="text-sm text-base-content/70">harvested last season</p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Ten years of farming that gives back to the soil
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Every box you order funds another hectare of regenerative farming
            in the valley.
          </p>
          <dl className="mt-10 flex flex-col divide-y divide-base-300">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex items-baseline justify-between gap-4 py-4">
                <dt className="text-base-content/70">{stat.label}</dt>
                <dd className="text-2xl font-bold tabular-nums">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
`,
  "block-stats-progress": `import Progress from "@/components/ui/progress";

const GOALS = [
  { label: "Trees planted", value: 82, current: "82,000", target: "100,000" },
  { label: "Volunteers signed up", value: 64, current: "1,280", target: "2,000" },
  { label: "Funds raised", value: 91, current: "€455k", target: "€500k" },
];

export function BlockStatsProgress() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Our 2026 goals, in public
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            We publish progress every Monday so you can see exactly where your
            donation went.
          </p>
        </div>

        <ul className="flex flex-col gap-4">
          {GOALS.map((goal) => (
            <li key={goal.label} className="rounded-box bg-base-100 p-6 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">{goal.label}</h3>
                <p className="text-sm text-base-content/70 tabular-nums">
                  <span className="text-lg font-bold text-base-content">{goal.current}</span> of {goal.target}
                </p>
              </div>
              <Progress
                color="primary"
                value={goal.value}
                max={100}
                aria-label={\`\${goal.label}: \${goal.value}% of goal\`}
                className="mt-4 h-2.5"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-stats-row": `import { Stat } from "@/components/ui/stat";

const STATS = [
  { title: "Active users", value: "48,200", desc: "+12% this quarter" },
  { title: "Countries", value: "94", desc: "6 added this year" },
  { title: "Uptime", value: "99.98%", desc: "Last 12 months" },
  { title: "Support reply", value: "4 min", desc: "Median, 24/7" },
];

export function BlockStatsRow() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Growing with the people who use it
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Numbers from our public dashboard, updated every night.
          </p>
        </div>

        <Stat direction="responsive" className="mt-12 w-full bg-base-100">
          {STATS.map((stat) => (
            <Stat.Item key={stat.title}>
              <Stat.Title>{stat.title}</Stat.Title>
              <Stat.Value className="tabular-nums">{stat.value}</Stat.Value>
              <Stat.Desc>{stat.desc}</Stat.Desc>
            </Stat.Item>
          ))}
        </Stat>
      </div>
    </section>
  );
}
`,
  "block-stats-split": `const STATS = [
  { value: "12M", label: "Meals delivered since 2019" },
  { value: "3,400", label: "Partner restaurants" },
  { value: "28 min", label: "Average delivery time" },
  { value: "4.8", label: "Rating across both app stores" },
];

export function BlockStatsSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-primary">By the numbers</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Small kitchens, delivered at city scale
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            We started with six restaurants in one neighbourhood. Today we
            deliver in 40 cities and still pay kitchens within a day.
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
          {STATS.map((stat) => (
            <div key={stat.label} className="border-t-2 border-base-content pt-4">
              <dt className="text-base-content/70">{stat.label}</dt>
              <dd className="order-first mb-2 text-5xl font-bold tracking-tight tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
`,
  "block-team-avatars": `import { Avatar } from "@/components/ui/avatar";
import Button from "@/components/ui/button";

const PROFILE = "https://img.daisyui.com/images/profile/demo";

const PEOPLE = [
  { name: "Ada Moreau", role: "Founder", photo: \`\${PROFILE}/wonderperson@192.webp\` },
  { name: "Ben Okafor", role: "Engineering", photo: \`\${PROFILE}/batperson@192.webp\` },
  { name: "Chloé Martin", role: "Design", photo: \`\${PROFILE}/distracted1@192.webp\` },
  { name: "Dev Patel", role: "Engineering", photo: \`\${PROFILE}/spiderperson@192.webp\` },
  { name: "Elif Yildiz", role: "Support", photo: \`\${PROFILE}/distracted2@192.webp\` },
];

export function BlockTeamAvatars() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          The people behind the app
        </h2>

        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {PEOPLE.map((person) => (
            <li key={person.name} className="flex flex-col items-center text-center">
              <Avatar src={person.photo} alt="" size="lg" />
              <h3 className="mt-4 font-semibold">{person.name}</h3>
              <p className="text-sm text-base-content/70">{person.role}</p>
            </li>
          ))}
          <li className="flex flex-col items-center justify-center rounded-box border-2 border-dashed border-base-300 p-6 text-center">
            <h3 className="font-semibold">This could be you</h3>
            <p className="mt-1 text-sm text-base-content/70">We&apos;re hiring two engineers.</p>
            <Button size="sm" variant="outline" className="mt-4">
              Open roles
            </Button>
          </li>
        </ul>
      </div>
    </section>
  );
}
`,
  "block-team-cards": `import { Card } from "@/components/ui/card";
import Link from "@/components/ui/link";

const PROFILE = "https://img.daisyui.com/images/profile/demo";

const PEOPLE = [
  { name: "Chloé Martin", role: "Lead Designer", bio: "Ten years designing tools for doctors and nurses. Draws every screen on paper first.", photo: \`\${PROFILE}/distracted1@192.webp\` },
  { name: "Dev Patel", role: "Staff Engineer", bio: "Keeps the app fast on old phones. Previously built payments at two startups.", photo: \`\${PROFILE}/spiderperson@192.webp\` },
  { name: "Elif Yildiz", role: "Clinical Advisor", bio: "Practising GP who checks that every feature fits a real consultation.", photo: \`\${PROFILE}/distracted2@192.webp\` },
];

export function BlockTeamCards() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Meet the team</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Designers, engineers and clinicians building software for clinics.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {PEOPLE.map((person) => (
            <li key={person.name}>
              <Card className="h-full">
                <Card.Body>
                  <div className="flex items-center gap-4">
                    <img src={person.photo} alt="" className="size-14 rounded-field object-cover" />
                    <div>
                      <Card.Title className="text-base">{person.name}</Card.Title>
                      <p className="text-sm text-base-content/70">{person.role}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-pretty text-base-content/70">{person.bio}</p>
                  <div className="mt-2 flex gap-1">
                    <Link href="#" aria-label={\`\${person.name} on LinkedIn\`} variant="hover" className="grid size-8 place-items-center rounded-field text-base-content/70 transition-colors duration-150 ease-out hover:bg-base-200 hover:text-base-content">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                        <path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3V9Zm6 0h3v1.7c.5-.9 1.7-1.9 3.5-1.9 3.6 0 4.5 2.2 4.5 5.3V21h-3v-6.2c0-1.5-.2-3.2-2.2-3.2s-2.8 1.5-2.8 3.2V21H9V9Z" />
                      </svg>
                    </Link>
                    <Link href="#" aria-label={\`Email \${person.name}\`} variant="hover" className="grid size-8 place-items-center rounded-field text-base-content/70 transition-colors duration-150 ease-out hover:bg-base-200 hover:text-base-content">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
                        <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
                      </svg>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-team-founders": `const PROFILE = "https://img.daisyui.com/images/profile/demo";

const FOUNDERS = [
  {
    name: "Ada Moreau",
    role: "Co-founder, CEO",
    photo: \`\${PROFILE}/wonderperson@192.webp\`,
    bio: "Ran logistics for a grocery chain for eight years and kept seeing the same spreadsheet problems. Started the company to fix them.",
  },
  {
    name: "Ben Okafor",
    role: "Co-founder, CTO",
    photo: \`\${PROFILE}/batperson@192.webp\`,
    bio: "Built routing software at two delivery startups. Cares about boring, reliable systems and short meetings.",
  },
];

export function BlockTeamFounders() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Founded by operators</h2>

        <ul className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8">
          {FOUNDERS.map((person) => (
            <li key={person.name} className="flex flex-col gap-6 sm:flex-row md:flex-col lg:flex-row">
              <img
                src={person.photo}
                alt=""
                className="size-40 shrink-0 rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
              />
              <div>
                <h3 className="text-xl font-semibold">{person.name}</h3>
                <p className="text-primary">{person.role}</p>
                <p className="mt-3 text-pretty text-base-content/70">{person.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-team-grid": `const PROFILE = "https://img.daisyui.com/images/profile/demo";

const PEOPLE = [
  { name: "Ada Moreau", role: "Founder & CEO", photo: \`\${PROFILE}/wonderperson@192.webp\` },
  { name: "Ben Okafor", role: "Head of Engineering", photo: \`\${PROFILE}/batperson@192.webp\` },
  { name: "Chloé Martin", role: "Product Designer", photo: \`\${PROFILE}/distracted1@192.webp\` },
  { name: "Dev Patel", role: "Backend Engineer", photo: \`\${PROFILE}/spiderperson@192.webp\` },
  { name: "Elif Yildiz", role: "Customer Success", photo: \`\${PROFILE}/distracted2@192.webp\` },
  { name: "Finn Larsen", role: "Frontend Engineer", photo: \`\${PROFILE}/superperson@192.webp\` },
  { name: "Grace Liu", role: "Marketing", photo: \`\${PROFILE}/distracted3@192.webp\` },
  { name: "Hugo Silva", role: "Sales", photo: \`\${PROFILE}/averagebulk@192.webp\` },
];

export function BlockTeamGrid() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">Our team</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Twelve people, four time zones, one product
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Small on purpose. Everyone talks to customers every week.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {PEOPLE.map((person) => (
            <li key={person.name} className="flex flex-col items-center text-center">
              <img
                src={person.photo}
                alt=""
                className="size-32 rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10 sm:size-40"
              />
              <h3 className="mt-4 font-semibold">{person.name}</h3>
              <p className="text-sm text-base-content/70">{person.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-team-list": `import { Avatar } from "@/components/ui/avatar";

const PROFILE = "https://img.daisyui.com/images/profile/demo";

const PEOPLE = [
  { name: "Ada Moreau", role: "Managing Partner", focus: "Strategy, finance", photo: \`\${PROFILE}/wonderperson@192.webp\` },
  { name: "Ben Okafor", role: "Partner", focus: "Technology, data", photo: \`\${PROFILE}/batperson@192.webp\` },
  { name: "Grace Liu", role: "Partner", focus: "Brand, growth", photo: \`\${PROFILE}/distracted3@192.webp\` },
  { name: "Hugo Silva", role: "Principal", focus: "Operations", photo: \`\${PROFILE}/averagebulk@192.webp\` },
];

export function BlockTeamList() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Partners</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Every client works directly with a partner, from the first call to
            the final report.
          </p>
        </div>

        <ul className="divide-y divide-base-300 border-y border-base-300">
          {PEOPLE.map((person) => (
            <li key={person.name}>
              <a href="#" className="group flex items-center gap-4 py-5">
                <Avatar src={person.photo} alt="" size="sm" />
                <div className="min-w-0 grow">
                  <h3 className="font-semibold">{person.name}</h3>
                  <p className="text-sm text-base-content/70">{person.role}</p>
                </div>
                <p className="hidden text-sm text-base-content/70 sm:block">{person.focus}</p>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-base-content/40 transition-[translate,color] duration-150 ease-out group-hover:translate-x-0.5 group-hover:text-base-content rtl:rotate-180" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-testimonials-carousel": `import { Avatar } from "@/components/ui/avatar";
import { Rating } from "@/components/ui/rating";
import { Carousel } from "@/components/ui/carousel";

const STOCK = "https://img.daisyui.com/images/stock";

const REVIEWS = [
  { name: "Clara B.", place: "Lisbon", avatar: \`\${STOCK}/photo-1534528741775-53994a69daeb.webp\`, quote: "The guide knew every back street. We ate where locals eat and never waited in a line." },
  { name: "Noah F.", place: "Kyoto", avatar: \`\${STOCK}/photo-1567653418876-5bb0e566e1c2.webp\`, quote: "Booked the night before and everything was ready at the station. Zero stress." },
  { name: "Ines R.", place: "Marrakesh", avatar: \`\${STOCK}/photo-1635805737707-575885ab0820.webp\`, quote: "Small group, great pace, and they sorted a missed train for us within minutes." },
  { name: "Sam T.", place: "Oaxaca", avatar: \`\${STOCK}/photo-1534528741775-53994a69daeb.webp\`, quote: "Best food tour I've done. The mole tasting alone was worth the trip." },
  { name: "Yuki H.", place: "Tbilisi", avatar: \`\${STOCK}/photo-1567653418876-5bb0e566e1c2.webp\`, quote: "Felt like visiting a friend's city. Already planning the next one." },
];

export function BlockTestimonialsCarousel() {
  return (
    <section className="w-full bg-base-100 py-16 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Travellers&apos; reviews
          </h2>
          <p className="mt-2 text-base-content/70">Swipe to read more.</p>
        </div>
        <p className="text-sm text-base-content/70">
          <span className="text-lg font-bold text-base-content tabular-nums">4.9</span> average from 6,300 trips
        </p>
      </div>

      <Carousel className="mx-auto mt-10 w-full max-w-6xl gap-4 scroll-px-6 px-6 pb-2">
        {REVIEWS.map((review) => (
          <Carousel.Item key={review.name + review.place} className="w-[85%] sm:w-[45%] lg:w-[30%]">
            <figure className="flex w-full flex-col rounded-box border border-base-300 p-6">
              <Rating name={\`rating-\${review.place}\`} value={5} readOnly size="xs">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Rating.Item key={star} itemIndex={star} color="bg-warning" />
                ))}
              </Rating>
              <blockquote className="mt-4 grow text-pretty">&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Avatar src={review.avatar} alt="" size="xs" />
                <div>
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="text-sm text-base-content/70">Trip to {review.place}</p>
                </div>
              </figcaption>
            </figure>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}
`,
  "block-testimonials-grid": `import { Avatar } from "@/components/ui/avatar";
import { Rating } from "@/components/ui/rating";

const STOCK = "https://img.daisyui.com/images/stock";

const REVIEWS = [
  {
    quote: "Setup took one afternoon. By Monday the whole support team had moved over and nobody asked for the old tool back.",
    name: "Jonas Weber",
    role: "Support Lead, Kestrel",
    avatar: \`\${STOCK}/photo-1534528741775-53994a69daeb.webp\`,
  },
  {
    quote: "The reports alone are worth it. I used to spend Friday building slides; now I send a link.",
    name: "Aisha Khan",
    role: "COO, Halcyon",
    avatar: \`\${STOCK}/photo-1567653418876-5bb0e566e1c2.webp\`,
  },
  {
    quote: "Customers notice. Our reply time dropped from a day to under an hour and reviews went up with it.",
    name: "Tomás Ruiz",
    role: "Founder, Vertex",
    avatar: \`\${STOCK}/photo-1635805737707-575885ab0820.webp\`,
  },
];

export function BlockTestimonialsGrid() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Loved by support teams
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            4.9 out of 5 from more than 1,200 reviews.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <li key={review.name}>
              <figure className="flex h-full flex-col rounded-box bg-base-100 p-6 shadow-sm">
                <Rating name={\`rating-\${review.name}\`} value={5} readOnly size="xs">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Rating.Item key={star} itemIndex={star} color="bg-warning" />
                  ))}
                </Rating>
                <blockquote className="mt-4 text-pretty">&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 pt-6 shadow-[0_-1px_0] shadow-base-300">
                  <Avatar src={review.avatar} alt="" size="xs" />
                  <div>
                    <p className="text-sm font-semibold">{review.name}</p>
                    <p className="text-sm text-base-content/70">{review.role}</p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-testimonials-masonry": `import { Avatar } from "@/components/ui/avatar";

const REVIEWS = [
  { name: "Priya S.", handle: "@priyabuilds", quote: "Shipped our landing page in a day. The components just fit together." },
  { name: "Leo M.", handle: "@leomakes", quote: "I've tried every UI kit out there. This is the first one where I didn't fight the styles after a week. Themes switch cleanly and the props are typed, which saves me a lot of guessing." },
  { name: "Hana K.", handle: "@hanak", quote: "The docs answer the question before I have it." },
  { name: "Ravi P.", handle: "@ravip", quote: "Dark mode worked on the first try. That has never happened to me before." },
  { name: "Sofia D.", handle: "@sofiad", quote: "Our design system was 4,000 lines of CSS. Now it's a theme file and these components. New hires are productive on day two." },
  { name: "Omar A.", handle: "@omar_a", quote: "Copy, paste, done. Exactly what I want from a component library." },
];

export function BlockTestimonialsMasonry() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          What developers are saying
        </h2>

        <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {REVIEWS.map((review) => (
            <li key={review.handle} className="mb-4 break-inside-avoid">
              <figure className="rounded-box bg-base-100 p-6 shadow-sm">
                <figcaption className="flex items-center gap-3">
                  <Avatar placeholder size="xs">
                    <span className="text-xs">{review.name.slice(0, 1)}</span>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">{review.name}</p>
                    <p className="text-sm text-base-content/60">{review.handle}</p>
                  </div>
                </figcaption>
                <blockquote className="mt-4 text-pretty">{review.quote}</blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
  "block-testimonials-quote": `import { Avatar } from "@/components/ui/avatar";
import { Rating } from "@/components/ui/rating";

export function BlockTestimonialsQuote() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <figure className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Rating name="quote-rating" value={5} readOnly size="sm">
          {[1, 2, 3, 4, 5].map((star) => (
            <Rating.Item key={star} itemIndex={star} color="bg-warning" />
          ))}
        </Rating>

        <blockquote className="mt-6 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          &ldquo;We replaced three tools and a weekly status meeting. The team
          finally knows what everyone is working on without asking.&rdquo;
        </blockquote>

        <figcaption className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-6 sm:text-start">
          <div className="flex items-center gap-3">
            <Avatar
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt=""
              size="sm"
            />
            <div>
              <p className="font-semibold">Maya Lindqvist</p>
              <p className="text-sm text-base-content/70">Head of Product, Northwind</p>
            </div>
          </div>
          <span className="hidden h-10 w-px bg-base-300 sm:block" aria-hidden="true" />
          <span className="flex items-center gap-2 text-base-content/60">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-6" aria-hidden="true">
              <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
            </svg>
            <span className="text-lg font-semibold tracking-tight">Northwind</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
`,
  "block-testimonials-split": `export function BlockTestimonialsSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <figure className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <img
          src="/images/blocks/person.svg"
          alt="Portrait of Elena Novak"
          className="aspect-[4/5] w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
        />

        <div>
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-10 text-primary" aria-hidden="true">
            <path d="M4 11a5 5 0 0 1 5-5v2a3 3 0 0 0-3 3h3v7H4v-7Zm11 0a5 5 0 0 1 5-5v2a3 3 0 0 0-3 3h3v7h-5v-7Z" />
          </svg>
          <blockquote className="mt-6 text-2xl font-medium tracking-tight text-pretty sm:text-3xl">
            &ldquo;I hired four designers through the platform in a month. Every
            one of them is still with us two years later.&rdquo;
          </blockquote>
          <figcaption className="mt-8">
            <p className="font-semibold">Elena Novak</p>
            <p className="text-base-content/70">Design Director, Meridian</p>
          </figcaption>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-base-300 pt-8">
            <div>
              <dt className="text-sm text-base-content/70">Time to hire</dt>
              <dd className="order-first text-3xl font-bold tabular-nums">−60%</dd>
            </div>
            <div>
              <dt className="text-sm text-base-content/70">Two-year retention</dt>
              <dd className="order-first text-3xl font-bold tabular-nums">100%</dd>
            </div>
          </dl>
        </div>
      </figure>
    </section>
  );
}
`,
};
