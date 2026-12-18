import { createSignal, type Component } from "solid-js";

import Button from "../../../../registry/components/solid/forms/button";
import Checkbox from "../../../../registry/components/solid/forms/checkbox";
import Toggle from "../../../../registry/components/solid/forms/toggle";
import { Input } from "../../../../registry/components/solid/forms/input";
import Select from "../../../../registry/components/solid/forms/select";
import Range from "../../../../registry/components/solid/forms/range";
import { Rating } from "../../../../registry/components/solid/forms/rating";
import { Filter } from "../../../../registry/components/solid/forms/filter";
import { Dropdown } from "../../../../registry/components/solid/forms/dropdown";
import { Modal, useModal } from "../../../../registry/components/solid/feedback/modal";
import { Toaster, toast } from "../../../../registry/components/solid/feedback/toast";
import { Tooltip } from "../../../../registry/components/solid/feedback/tooltip";
import { Drawer, useDrawer } from "../../../../registry/components/solid/layout/drawer";
import { Tabs } from "../../../../registry/components/solid/navigation/tabs";
import { Dock } from "../../../../registry/components/solid/navigation/dock";
import { Pagination } from "../../../../registry/components/solid/navigation/pagination";
import { Menu } from "../../../../registry/components/solid/navigation/menu";
import { Steps } from "../../../../registry/components/solid/navigation/steps";
import { Accordion } from "../../../../registry/components/solid/data-display/accordion";
import { Collapse } from "../../../../registry/components/solid/data-display/collapse";
import { Carousel } from "../../../../registry/components/solid/data-display/carousel";
import { Countdown, createCountdown } from "../../../../registry/components/solid/data-display/countdown";
import Calendar from "../../../../registry/components/solid/data-display/calendar";
import { Swap } from "../../../../registry/components/solid/effects/swap";
import ThemeController from "../../../../registry/components/solid/effects/theme-controller";
import Hover3D from "../../../../registry/components/solid/effects/hover-3d";

/** Shows a value the tests can read. */
function Out(props: { id: string; value: unknown }) {
  return <output data-testid={props.id}>{String(props.value)}</output>;
}

const ButtonFixture: Component = () => {
  const [count, setCount] = createSignal(0);
  return (
    <div class="flex gap-2">
      <Button color="primary" onClick={() => setCount((c) => c + 1)}>
        Increment
      </Button>
      <Button disabled>Disabled</Button>
      <Out id="count" value={count()} />
    </div>
  );
};

const FormControlsFixture: Component = () => {
  const [checked, setChecked] = createSignal(false);
  const [on, setOn] = createSignal(false);
  const [text, setText] = createSignal("");
  const [fruit, setFruit] = createSignal("apple");
  const [volume, setVolume] = createSignal(50);
  return (
    <div class="flex flex-col gap-4 w-80">
      <label class="flex gap-2">
        <Checkbox aria-label="Accept" checked={checked()} onChange={(e) => setChecked(e.currentTarget.checked)} />
        Accept
      </label>
      <Toggle aria-label="Notifications" checked={on()} onChange={(e) => setOn(e.currentTarget.checked)} />
      <Input aria-label="Name" value={text()} onInput={(e) => setText(e.currentTarget.value)} />
      <Select aria-label="Fruit" value={fruit()} onChange={(e) => setFruit(e.currentTarget.value)}>
        <option value="apple">Apple</option>
        <option value="pear">Pear</option>
      </Select>
      <Range
        aria-label="Volume"
        min={0}
        max={100}
        value={volume()}
        onInput={(e) => setVolume(Number(e.currentTarget.value))}
      />
      <Out id="checked" value={checked()} />
      <Out id="on" value={on()} />
      <Out id="text" value={text()} />
      <Out id="fruit" value={fruit()} />
      <Out id="volume" value={volume()} />
    </div>
  );
};

const RatingFixture: Component = () => {
  const [value, setValue] = createSignal(2);
  return (
    <div>
      <Rating name="stars" value={value()} onValueChange={setValue}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Rating.Item itemIndex={i} />
        ))}
      </Rating>
      <Out id="rating" value={value()} />
    </div>
  );
};

const FilterFixture: Component = () => (
  <Filter name="framework">
    <Filter.Reset />
    <Filter.Item label="Solid" />
    <Filter.Item label="React" />
  </Filter>
);

const DropdownFixture: Component = () => {
  const [picked, setPicked] = createSignal("none");
  return (
    <div>
      <Dropdown>
        <Dropdown.Trigger>Open menu</Dropdown.Trigger>
        <Dropdown.Content class="w-40">
          <Dropdown.Item onClick={() => setPicked("first")}>First</Dropdown.Item>
          <Dropdown.Item onClick={() => setPicked("second")}>Second</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
      <div class="mt-40">
        <Out id="picked" value={picked()} />
      </div>
    </div>
  );
};

const ModalFixture: Component = () => {
  const modal = useModal();
  return (
    <div>
      <Button onClick={modal.open}>Open modal</Button>
      <Out id="open" value={modal.isOpen()} />
      <Modal ref={modal.ref} onClose={modal.close}>
        <Modal.Box>
          <Modal.Close aria-label="Close" />
          <Modal.Header title="Hello" />
          <Modal.Body>Modal body</Modal.Body>
        </Modal.Box>
      </Modal>
    </div>
  );
};

const ToastFixture: Component = () => (
  <div>
    <Button onClick={() => toast.success("Saved")}>Save</Button>
    <Toaster />
  </div>
);

const TooltipFixture: Component = () => (
  <div class="pt-16">
    <Tooltip content="Tip text">
      <Button>Hover me</Button>
    </Tooltip>
  </div>
);

const DrawerFixture: Component = () => {
  const drawer = useDrawer();
  return (
    <Drawer open={drawer.open()} onClose={drawer.close} onOpen={drawer.openDrawer} onToggle={drawer.toggle}>
      <Drawer.Content>
        <Button onClick={drawer.openDrawer}>Open drawer</Button>
      </Drawer.Content>
      <Drawer.Side>
        <ul class="menu bg-base-200 min-h-full w-64 p-4" data-testid="drawer-panel">
          <li>Drawer item</li>
          <li>
            <Drawer.Close>Close drawer</Drawer.Close>
          </li>
        </ul>
      </Drawer.Side>
    </Drawer>
  );
};

const TabsFixture: Component = () => (
  <Tabs defaultValue="one" variant="box">
    <Tabs.List>
      <Tabs.Trigger value="one">One</Tabs.Trigger>
      <Tabs.Trigger value="two">Two</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="one">First panel</Tabs.Content>
    <Tabs.Content value="two">Second panel</Tabs.Content>
  </Tabs>
);

const DockFixture: Component = () => {
  const [value, setValue] = createSignal("home");
  return (
    <div>
      <Dock value={value()} onValueChange={setValue} class="relative">
        <Dock.Item value="home">
          <Dock.ItemLabel>Home</Dock.ItemLabel>
        </Dock.Item>
        <Dock.Item value="settings">
          <Dock.ItemLabel>Settings</Dock.ItemLabel>
        </Dock.Item>
      </Dock>
      <Out id="dock" value={value()} />
    </div>
  );
};

const PaginationFixture: Component = () => {
  const [page, setPage] = createSignal(1);
  return (
    <div>
      <Pagination value={page()} onValueChange={setPage}>
        <Pagination.Item value={1} />
        <Pagination.Item value={2} />
        <Pagination.Item value={3} />
      </Pagination>
      <Out id="page" value={page()} />
    </div>
  );
};

const MenuStepsFixture: Component = () => {
  const [active, setActive] = createSignal("inbox");
  const [step, setStep] = createSignal(0);
  return (
    <div class="flex flex-col gap-4">
      <Menu active={active()} class="w-56 bg-base-200 rounded-box">
        <Menu.Item value="inbox">
          <a onClick={() => setActive("inbox")}>Inbox</a>
        </Menu.Item>
        <Menu.Item value="sent">
          <a onClick={() => setActive("sent")}>Sent</a>
        </Menu.Item>
      </Menu>
      <Steps activeStep={step()}>
        <Steps.Item>Cart</Steps.Item>
        <Steps.Item>Shipping</Steps.Item>
        <Steps.Item>Payment</Steps.Item>
      </Steps>
      <Button onClick={() => setStep((s) => s + 1)}>Next step</Button>
    </div>
  );
};

const AccordionCollapseFixture: Component = () => (
  <div class="w-96">
    <Accordion name="faq">
      <Accordion.Item icon="arrow" defaultOpen>
        <Accordion.Trigger>Question one</Accordion.Trigger>
        <Accordion.Content>Answer one</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item icon="arrow">
        <Accordion.Trigger>Question two</Accordion.Trigger>
        <Accordion.Content>Answer two</Accordion.Content>
      </Accordion.Item>
    </Accordion>
    <Collapse method="checkbox" icon="plus" class="mt-4" data-testid="collapse">
      <Collapse.Title>More details</Collapse.Title>
      <Collapse.Content>Hidden details</Collapse.Content>
    </Collapse>
  </div>
);

const CarouselFixture: Component = () => (
  <div class="w-64">
    <Carousel class="w-64" data-testid="carousel">
      {[1, 2, 3].map((n) => (
        <Carousel.Item full id={`slide${n}`}>
          <div class="h-32 w-full bg-base-300 grid place-items-center">Slide {n}</div>
        </Carousel.Item>
      ))}
    </Carousel>
    <Carousel.Indicators count={3} prefix="slide" />
  </div>
);

const CountdownFixture: Component = () => {
  const seconds = createCountdown(30, 200);
  return (
    <Countdown class="font-mono text-4xl" data-testid="countdown">
      <Countdown.Value value={seconds()} />
    </Countdown>
  );
};

const CalendarFixture: Component = () => {
  const [date, setDate] = createSignal("");
  return (
    <div>
      <Calendar value="2026-12-01" onChange={setDate} class="bg-base-100 border border-base-300 rounded-box" />
      <Out id="date" value={date()} />
    </div>
  );
};

const EffectsFixture: Component = () => {
  const [checked, setChecked] = createSignal(false);
  return (
    <div class="flex flex-col gap-4 items-start">
      <Swap effect="rotate" onChange={setChecked} data-testid="swap">
        <Swap.On>ON</Swap.On>
        <Swap.Off>OFF</Swap.Off>
      </Swap>
      <Out id="swap-state" value={checked()} />
      <div data-testid="theme">
        <ThemeController />
      </div>
      <Hover3D data-testid="hover3d">
        <div class="h-24 w-40 bg-primary rounded-box" />
      </Hover3D>
    </div>
  );
};

export const fixtures: Record<string, Component> = {
  button: ButtonFixture,
  "form-controls": FormControlsFixture,
  rating: RatingFixture,
  filter: FilterFixture,
  dropdown: DropdownFixture,
  modal: ModalFixture,
  toast: ToastFixture,
  tooltip: TooltipFixture,
  drawer: DrawerFixture,
  tabs: TabsFixture,
  dock: DockFixture,
  pagination: PaginationFixture,
  "menu-steps": MenuStepsFixture,
  "accordion-collapse": AccordionCollapseFixture,
  carousel: CarouselFixture,
  countdown: CountdownFixture,
  calendar: CalendarFixture,
  effects: EffectsFixture,
};
