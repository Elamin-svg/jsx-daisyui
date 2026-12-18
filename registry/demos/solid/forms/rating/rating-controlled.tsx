import { For, createSignal } from "solid-js";
import { Rating } from "@registry/components/solid/forms/rating";

export function RatingControlled() {
  const [value, setValue] = createSignal(3);

  return (
    <div class="flex flex-col gap-4">
      <Rating name="rating-controlled" value={value()} onValueChange={setValue} size="lg">
        <Rating.Hidden onClick={() => setValue(0)} />
        <For each={[1, 2, 3, 4, 5]}>
          {(n) => <Rating.Item itemIndex={n} mask="mask-star-2" color="bg-orange-400" aria-label={`${n} star`} />}
        </For>
      </Rating>
      <p class="text-sm text-base-content/60">
        Selected: <strong>{value() > 0 ? `${value()} / 5` : "none (cleared)"}</strong>
      </p>
    </div>
  );
}
