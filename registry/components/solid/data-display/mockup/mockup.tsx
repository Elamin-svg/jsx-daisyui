import { splitProps, type ComponentProps } from "solid-js";
import { tv } from "tailwind-variants";

const mockupVariants = tv({
  slots: {
    browser: "mockup-browser border border-base-300 w-full",
    browserToolbar: "mockup-browser-toolbar",
    browserInput: "input",
    code: "mockup-code w-full",
    phone: "mockup-phone",
    phoneCamera: "mockup-phone-camera",
    phoneDisplay: "mockup-phone-display",
    window: "mockup-window border border-base-300 w-full",
  },
});

export type MockupBrowserProps = Omit<ComponentProps<"div">, "color">;

function MockupBrowser(props: MockupBrowserProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={mockupVariants().browser({ class: local.class })} {...rest} />;
}

export type MockupBrowserToolbarProps = Omit<ComponentProps<"div">, "color"> & {
  url?: string;
};

function MockupBrowserToolbar(props: MockupBrowserToolbarProps) {
  const [local, rest] = splitProps(props, ["url", "class", "children"]);
  const { browserToolbar, browserInput } = mockupVariants();
  return (
    <div class={browserToolbar({ class: local.class })} {...rest}>
      {local.children ?? <div class={browserInput()}>{local.url}</div>}
    </div>
  );
}

export type MockupCodeProps = Omit<ComponentProps<"div">, "color">;

function MockupCode(props: MockupCodeProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={mockupVariants().code({ class: local.class })} {...rest} />;
}

export type MockupCodeLineProps = Omit<ComponentProps<"pre">, "color"> & {
  prefix?: string;
};

function MockupCodeLine(props: MockupCodeLineProps) {
  const [local, rest] = splitProps(props, ["prefix", "children"]);
  return (
    <pre data-prefix={local.prefix} {...rest}>
      <code>{local.children}</code>
    </pre>
  );
}

export type MockupPhoneProps = Omit<ComponentProps<"div">, "color">;

function MockupPhone(props: MockupPhoneProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={mockupVariants().phone({ class: local.class })} {...rest} />;
}

export type MockupPhoneCameraProps = Omit<ComponentProps<"div">, "color">;

function MockupPhoneCamera(props: MockupPhoneCameraProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={mockupVariants().phoneCamera({ class: local.class })} {...rest} />;
}

export type MockupPhoneDisplayProps = Omit<ComponentProps<"div">, "color">;

function MockupPhoneDisplay(props: MockupPhoneDisplayProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={mockupVariants().phoneDisplay({ class: local.class })} {...rest} />;
}

export type MockupWindowProps = Omit<ComponentProps<"div">, "color">;

function MockupWindow(props: MockupWindowProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return <div class={mockupVariants().window({ class: local.class })} {...rest} />;
}

const MockupBrowserComponent = Object.assign(MockupBrowser, {
  Toolbar: MockupBrowserToolbar,
});

const MockupCodeComponent = Object.assign(MockupCode, {
  Line: MockupCodeLine,
});

const MockupPhoneComponent = Object.assign(MockupPhone, {
  Camera: MockupPhoneCamera,
  Display: MockupPhoneDisplay,
});

export {
  MockupBrowserComponent as MockupBrowser,
  MockupCodeComponent as MockupCode,
  MockupPhoneComponent as MockupPhone,
  MockupWindow,
};
