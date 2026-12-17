import { mergeProps } from "solid-js";
import { CircleCheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon } from "lucide-solid";
import { Toaster as Sonner, toast as sonnerToast, type ToasterProps } from "solid-sonner";

function Toaster(props: ToasterProps) {
  const merged = mergeProps(
    {
      position: "bottom-right" as const,
      icons: {
        success: <CircleCheckIcon class="size-4" />,
        info: <InfoIcon class="size-4" />,
        warning: <TriangleAlertIcon class="size-4" />,
        error: <OctagonXIcon class="size-4" />,
      },
      toastOptions: {
        unstyled: true,
        classNames: {
          toast: "alert w-72",
          success: "alert-success",
          error: "alert-error",
          warning: "alert-warning",
          info: "alert-info",
          loader: "static!",
          actionButton: "btn btn-sm btn-neutral ml-auto",
        },
      },
    },
    props,
  );
  return <Sonner {...merged} />;
}

export { Toaster, sonnerToast as toast };
