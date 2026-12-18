import { Countdown, createCountdownTimer } from "@registry/components/solid/data-display/countdown";

export function CountdownTimerBoxed() {
  const time = createCountdownTimer(3 * 86400 + 12 * 3600 + 45 * 60);
  return (
    <Countdown.Timer
      days={time().days}
      hours={time().hours}
      minutes={time().minutes}
      seconds={time().seconds}
      boxed
      size="text-5xl"
    />
  );
}
