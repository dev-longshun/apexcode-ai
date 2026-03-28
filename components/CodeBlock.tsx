import { ReactNode } from "react";

function Line({ children }: { children?: ReactNode }) {
  return <div className="text-gray-300 min-h-[1.5em]">{children}</div>;
}
function Kw({ children }: { children: ReactNode }) {
  return <span className="text-purple-400">{children}</span>;
}
function Str({ children }: { children: ReactNode }) {
  return <span className="text-green-400">{children}</span>;
}
function Var({ children }: { children: ReactNode }) {
  return <span className="text-blue-300">{children}</span>;
}
function Fn({ children }: { children: ReactNode }) {
  return <span className="text-yellow-300">{children}</span>;
}

export default function CodeBlock() {
  return (
    <div className="rounded-xl overflow-hidden border border-surface-border bg-[#0d1117]">
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border-b border-surface-border">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-gray-500 font-[family-name:var(--font-geist-mono)]">
          example.ts
        </span>
      </div>
      {/* Code */}
      <pre className="p-5 text-sm leading-relaxed overflow-x-auto font-[family-name:var(--font-geist-mono)]">
        <code>
          <Line>
            <Kw>import</Kw> {"{"} ApexCode {"}"} <Kw>from</Kw>{" "}
            <Str>&quot;@apexcode/sdk&quot;</Str>;
          </Line>
          <Line />
          <Line>
            <Kw>const</Kw> <Var>client</Var> = <Kw>new</Kw>{" "}
            <Fn>ApexCode</Fn>({"{"})
          </Line>
          <Line>
            {"  "}apiKey: <Var>process</Var>.env.
            <Var>APEXCODE_API_KEY</Var>,
          </Line>
          <Line>{"}"});</Line>
          <Line />
          <Line>
            <Kw>const</Kw> <Var>review</Var> = <Kw>await</Kw>{" "}
            <Var>client</Var>.<Fn>review</Fn>({"{"})
          </Line>
          <Line>
            {"  "}repository: <Str>&quot;my-org/my-repo&quot;</Str>,
          </Line>
          <Line>
            {"  "}branch: <Str>&quot;main&quot;</Str>,
          </Line>
          <Line>
            {"  "}checks: [<Str>&quot;security&quot;</Str>,{" "}
            <Str>&quot;performance&quot;</Str>,{" "}
            <Str>&quot;style&quot;</Str>],
          </Line>
          <Line>{"}"});</Line>
          <Line />
          <Line>
            <Var>console</Var>.<Fn>log</Fn>(<Var>review</Var>.summary);
          </Line>
        </code>
      </pre>
    </div>
  );
}
