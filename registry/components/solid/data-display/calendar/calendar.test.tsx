import { describe, it, expect } from "vitest";
import { createRenderer } from "../../test-utils";
import Calendar from "./index";

const render = createRenderer();

describe("Calendar", () => {
  it("renders a calendar-date element", () => {
    const c = render(() => <Calendar />);
    expect(c.querySelector("calendar-date")).toBeTruthy();
  });

  it("applies the cally class", () => {
    const c = render(() => <Calendar />);
    expect(c.querySelector(".cally")).toBeTruthy();
  });

  it("merges a custom class", () => {
    const c = render(() => <Calendar class="my-custom-class" />);
    expect(c.querySelector(".cally.my-custom-class")).toBeTruthy();
  });

  it("renders a month by default", () => {
    const c = render(() => <Calendar />);
    expect(c.querySelector("calendar-month")).toBeTruthy();
  });

  it("renders previous and next icons in their slots", () => {
    const c = render(() => <Calendar />);
    expect(c.querySelector('[slot="previous"]')).toBeTruthy();
    expect(c.querySelector('[slot="next"]')).toBeTruthy();
  });
});
