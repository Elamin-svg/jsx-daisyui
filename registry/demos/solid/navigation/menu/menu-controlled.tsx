import { createSignal } from "solid-js";
import { Menu } from "@registry/components/solid/navigation/menu";

export function MenuControlled() {
  const [active, setActive] = createSignal("home");

  return (
    <div class="flex flex-col gap-4">
      <p class="text-sm text-base-content/60">
        Active: <span class="font-mono text-primary">{active()}</span>
      </p>
      <Menu active={active()} class="bg-base-200 rounded-box w-56">
        <Menu.Item value="home">
          <a onClick={() => setActive("home")}>Home</a>
        </Menu.Item>
        <Menu.Item value="profile">
          <a onClick={() => setActive("profile")}>Profile</a>
        </Menu.Item>
        <Menu.Item value="settings">
          <a onClick={() => setActive("settings")}>Settings</a>
        </Menu.Item>
        <Menu.Item value="billing" disabled>
          <a>Billing</a>
        </Menu.Item>
      </Menu>
    </div>
  );
}
