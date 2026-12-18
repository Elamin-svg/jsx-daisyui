import { Countdown, createCountdownTimer } from "@registry/components/solid/data-display/countdown";
import Button from "@registry/components/solid/forms/button";

export function CountdownEcommerce() {
  const time = createCountdownTimer(2 * 3600);
  return (
    <div class="card bg-base-100 shadow-md w-72 border border-base-200">
      <div class="relative">
        <div class="bg-base-200 h-40 rounded-t-box flex items-center justify-center text-4xl">
          👟
        </div>
        <span class="badge badge-error absolute top-3 left-3 font-semibold">−40%</span>
      </div>
      <div class="card-body gap-2 p-4">
        <h2 class="card-title text-base">Air Max Sneaker</h2>
        <div class="flex items-baseline gap-2">
          <span class="text-xl font-bold">€59.99</span>
          <span class="text-sm line-through text-base-content/40">€99.99</span>
        </div>
        <div class="bg-error/10 rounded-box px-3 py-2 flex items-center justify-between mt-1">
          <span class="text-xs text-error font-medium">Deal ends in</span>
          <Countdown class="font-mono text-error text-lg font-semibold">
            <Countdown.Value value={time().hours} digits={2} />h&nbsp;
            <Countdown.Value value={time().minutes} digits={2} />m&nbsp;
            <Countdown.Value value={time().seconds} digits={2} />s
          </Countdown>
        </div>
        <Button color="error" size="sm" class="mt-1 w-full">Add to cart</Button>
      </div>
    </div>
  );
}
