import { createSignal, mergeProps, splitProps, Show, type ComponentProps } from "solid-js";
import { tv, type VariantProps } from "tailwind-variants";

/**
 * Controls a Modal. Pass `ref` to the Modal's `ref` prop; `isOpen` is a
 * signal, so read it as `isOpen()`.
 */
export function useModal() {
  let dialog: HTMLDialogElement | undefined;
  const [isOpen, setIsOpen] = createSignal(false);

  const ref = (el: HTMLDialogElement) => {
    dialog = el;
  };

  const open = () => {
    dialog?.showModal();
    setIsOpen(true);
  };

  const close = () => {
    dialog?.close();
    setIsOpen(false);
  };

  const toggle = () => (dialog?.open ? close() : open());

  return { ref, isOpen, open, close, toggle };
}

const modalVariants = tv({
  slots: {
    root: "modal",
    box: "modal-box relative",
    header: "mb-4",
    title: "font-bold text-lg",
    desc: "text-base-content/70 text-sm mt-1",
    action: "modal-action",
    backdrop: "modal-backdrop",
    close: "btn btn-sm btn-circle btn-ghost absolute right-2 top-2",
  },
  variants: {
    placement: {
      top: { root: "modal-top" },
      middle: { root: "modal-middle" },
      bottom: { root: "modal-bottom" },
      start: { root: "modal-start" },
      end: { root: "modal-end" },
    },
    responsive: {
      true: { root: "modal-bottom sm:modal-middle" },
    },
  },
});

type ModalVariants = VariantProps<typeof modalVariants>;

export type ModalProps = Omit<ComponentProps<"dialog">, "open"> &
  ModalVariants & {
    closeOnBackdrop?: boolean;
  };

function Modal(props: ModalProps) {
  const merged = mergeProps({ closeOnBackdrop: true }, props);
  const [local, rest] = splitProps(merged, [
    "placement",
    "responsive",
    "closeOnBackdrop",
    "class",
    "children",
  ]);
  const slots = () =>
    modalVariants({
      placement: local.responsive ? undefined : (local.placement ?? "middle"),
      responsive: local.responsive,
    });

  return (
    <dialog class={slots().root({ class: local.class })} {...rest}>
      {local.children}
      <Show when={local.closeOnBackdrop}>
        <form method="dialog" class={slots().backdrop()}>
          <button tabIndex={-1}>close</button>
        </form>
      </Show>
    </dialog>
  );
}

export type ModalBoxProps = Omit<ComponentProps<"div">, "color">;

function ModalBox(props: ModalBoxProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { box } = modalVariants();
  return <div class={box({ class: local.class })} {...rest} />;
}

export type ModalHeaderProps = Omit<ComponentProps<"div">, "color" | "title"> & {
  title: string;
  description?: string;
};

function ModalHeader(props: ModalHeaderProps) {
  const [local, rest] = splitProps(props, ["title", "description", "class"]);
  const { header, title, desc } = modalVariants();
  return (
    <div class={header({ class: local.class })} {...rest}>
      <h3 class={title()}>{local.title}</h3>
      <Show when={local.description}>
        <p class={desc()}>{local.description}</p>
      </Show>
    </div>
  );
}

export type ModalBodyProps = Omit<ComponentProps<"div">, "color">;

function ModalBody(props: ModalBodyProps) {
  return <div {...props} />;
}

export type ModalActionsProps = Omit<ComponentProps<"div">, "color">;

function ModalActions(props: ModalActionsProps) {
  const [local, rest] = splitProps(props, ["class"]);
  const { action } = modalVariants();
  return <div class={action({ class: local.class })} {...rest} />;
}

export type ModalCloseProps = Omit<ComponentProps<"button">, "color">;

function ModalClose(props: ModalCloseProps) {
  const merged = mergeProps({ children: "✕" }, props);
  const [local, rest] = splitProps(merged, ["class", "children"]);
  const { close } = modalVariants();
  return (
    <form method="dialog">
      <button class={close({ class: local.class })} {...rest}>
        {local.children}
      </button>
    </form>
  );
}

const ModalComponent = Object.assign(Modal, {
  Box: ModalBox,
  Header: ModalHeader,
  Body: ModalBody,
  Actions: ModalActions,
  Close: ModalClose,
});

export { ModalComponent as Modal };
