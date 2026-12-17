import { describe, it, expect } from "vitest";
import Skeleton from "./index";
import { createRenderer } from "../../test-utils";

const render = createRenderer();

describe("Skeleton", () => {
  it("renders with skeleton class", () => {
    const c = render(() => <Skeleton />);
    expect(c.querySelector(".skeleton")).toBeTruthy();
  });

  it("forwards ref", () => {
    let ref!: HTMLDivElement;
    render(() => <Skeleton ref={ref} />);
    expect(ref).toBeInstanceOf(HTMLElement);
  });
});
