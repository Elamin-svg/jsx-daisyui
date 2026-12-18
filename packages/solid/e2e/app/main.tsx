import { render } from "solid-js/web";
import { Dynamic } from "solid-js/web";
import { For, Show } from "solid-js";
import { fixtures } from "./fixtures";
import "./styles.css";

// /?fixture=<name> renders one fixture; without it, an index of all fixtures.
const name = new URLSearchParams(location.search).get("fixture");

function App() {
  return (
    <Show
      when={name && fixtures[name]}
      fallback={
        <ul>
          <For each={Object.keys(fixtures)}>
            {(key) => (
              <li>
                <a href={`?fixture=${key}`}>{key}</a>
              </li>
            )}
          </For>
        </ul>
      }
    >
      <main class="p-8" data-fixture={name}>
        <Dynamic component={fixtures[name!]} />
      </main>
    </Show>
  );
}

render(() => <App />, document.getElementById("root")!);
