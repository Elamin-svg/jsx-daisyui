import { describe, it, expect } from "vitest";
import { Dock } from "./index";
import { createRenderer } from "../../test-utils";

const render = createRenderer();

describe("Dock", () => {
  it("renders with dock class", () => {
    const c = render(() => <Dock><div /></Dock>);
    expect(c.querySelector(".dock")).toBeTruthy();
  });

  it("renders Dock.Item", () => {
    const c = render(() => <Dock>
        <Dock.Item value="item">item</Dock.Item>
      </Dock>
    );
    expect(c.textContent).toContain("item");
  });
});
