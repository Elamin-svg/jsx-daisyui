import { describe, it, expect } from "vitest";
import Checkbox from "./index";
import { createRenderer } from "../../test-utils";

const render = createRenderer();

describe("Checkbox", () => {
  it("renders an input[type=checkbox]", () => {
    const c = render(() => <Checkbox />);
    expect(c.querySelector("input[type=checkbox]")).toBeTruthy();
  });

  it("applies base checkbox class", () => {
    const c = render(() => <Checkbox />);
    expect(c.querySelector(".checkbox")).toBeTruthy();
  });

  it("applies color variant class", () => {
    const c = render(() => <Checkbox color="primary" />);
    expect(c.querySelector(".checkbox-primary")).toBeTruthy();
  });

  it("applies size variant class", () => {
    const c = render(() => <Checkbox size="sm" />);
    expect(c.querySelector(".checkbox-sm")).toBeTruthy();
  });

  it("sets indeterminate state via prop", () => {
    let ref!: HTMLInputElement;
    render(() => <Checkbox indeterminate ref={ref} />);
    expect(ref?.indeterminate).toBe(true);
  });

  it("does not set indeterminate when prop is false", () => {
    let ref!: HTMLInputElement;
    render(() => <Checkbox indeterminate={false} ref={ref} />);
    expect(ref?.indeterminate).toBe(false);
  });

  it("forwards ref to the input element", () => {
    let ref!: HTMLInputElement;
    render(() => <Checkbox ref={ref} />);
    expect(ref).toBeInstanceOf(HTMLInputElement);
  });
});
