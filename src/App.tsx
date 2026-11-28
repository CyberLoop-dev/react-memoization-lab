import { memo, useCallback, useMemo, useRef, useState } from "react";

type ChildProps = { data: { label: string; value: number }; onAction: () => void };
const MemoChild = memo(function MemoChild({ data, onAction }: ChildProps) {
  const renders = useRef(0);
  renders.current += 1;
  return <article className="child">
    <div><span className="eyebrow">MEMOIZED CHILD</span><h3>{data.label}</h3><p>Value passed as a prop: <strong>{data.value}</strong></p><p className="count">Child renders: <strong>{renders.current}</strong></p></div>
    <button onClick={onAction}>Run child action</button>
  </article>;
});

export default function App() {
  const [parentTicks, setParentTicks] = useState(0);
  const [value, setValue] = useState(7);
  const [stableProps, setStableProps] = useState(true);
  const [actions, setActions] = useState(0);
  const stableData = useMemo(() => ({ label: "Measured child value", value }), [value]);
  const data = stableProps ? stableData : { label: "Measured child value", value };
  const onChildAction = useCallback(() => setActions(current => current + 1), []);
  const derived = useMemo(() => {
    let total = 0;
    for (let i = 1; i <= value * 1000; i += 1) total += i % 17;
    return total;
  }, [value]);

  return <main className="shell">
    <header><p className="eyebrow">REACT PERFORMANCE PLAYGROUND</p><h1>Memoization Lab</h1><p>Change parent state and watch whether the memoized child renders again.</p></header>
    <section className="stats">
      <div><span>Parent updates</span><strong>{parentTicks}</strong></div>
      <div><span>Child actions</span><strong>{actions}</strong></div>
      <div><span>useMemo result</span><strong>{derived.toLocaleString()}</strong></div>
    </section>
    <section className="panel">
      <h2>1. Change parent state</h2>
      <p>These controls re-render the parent component.</p>
      <div className="actions"><button onClick={() => setParentTicks(n => n + 1)}>Update parent</button><button className="secondary" onClick={() => setValue(n => n + 1)}>Change child value</button></div>
      <label className="toggle"><input type="checkbox" checked={stableProps} onChange={e => setStableProps(e.target.checked)} /> Keep object prop stable with useMemo</label>
    </section>
    <section className="panel"><h2>2. Memoized child</h2><p>React.memo compares props. Toggle stable props off, then update the parent to see the child render count change.</p>
      <MemoChild data={data} onAction={onChildAction} />
    </section>
    <footer><span>React.memo</span><span>useMemo</span><span>useCallback</span><span>Local experiment · no API</span></footer>
  </main>;
}
