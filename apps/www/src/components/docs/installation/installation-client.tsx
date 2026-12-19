import { Tabs } from "@registry/components/react/navigation/tabs";
import { CodeBlock } from "../display/code-block";
import { CommandBlock } from "../display/command-block";

export function InstallationClient({
  name,
  source,
  html,
}: {
  name: string;
  source: string;
  html: string;
}) {
  return (
    <div className="pt-4 mb-8">
      <h2 className="text-2xl mb-2">Installation</h2>
      <Tabs defaultValue="command" variant="border">
        <Tabs.List>
          <Tabs.Trigger value="command" className="not-[.tab-active]:text-base-content/70!">Command</Tabs.Trigger>
          <Tabs.Trigger value="manually" className="not-[.tab-active]:text-base-content/70!">Manually</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="command">
          <CommandBlock name={name} />
        </Tabs.Content>
        <Tabs.Content value="manually">
          <CodeBlock code={source} html={html} label={`${name}.tsx`} />
        </Tabs.Content>
      </Tabs>
    </div>
  );
}
