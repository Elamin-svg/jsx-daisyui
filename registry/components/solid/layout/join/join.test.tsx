import { describe, it, expect } from "vitest";
import Join from "./index";
import { createRenderer } from "../../test-utils";

const render = createRenderer();

describe("Join", () => {
  it("renders with join class", () => {
    const c = render(() => <Join><div /></Join>);
    expect(c.querySelector(".join")).toBeTruthy();
  });

  it("forwards ref", () => {
    let ref!: HTMLDivElement;
    render(() => <Join ref={ref}><div /></Join>);
    expect(ref).toBeInstanceOf(HTMLElement);
  });
});
