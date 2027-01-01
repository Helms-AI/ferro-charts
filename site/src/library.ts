/** The ways a chart can be written. The numbers are the ones `ferro/live.ferro` expects. */
export const FORMS = { svg: 0, terminal: 1, json: 2 } as const;
export type Form = keyof typeof FORMS;

interface LiveExports extends WebAssembly.Exports {
  readonly memory: WebAssembly.Memory;
  /** Writes the address and length of a text at `result`. */
  draw(result: number, kind: bigint, form: bigint, cups: number, count: bigint): void;
}

export interface Drawing { readonly text: string; readonly milliseconds: number }
export interface Library { draw(kind: number, form: Form, cups: readonly number[]): Drawing }

/** Loads Ferro Charts, compiled to WebAssembly from `ferro/live.ferro`. */
export async function loadLibrary(): Promise<Library> {
  const response = await fetch(`${import.meta.env.BASE_URL}wasm/live.wasm`);
  if (!response.ok) throw new Error(`live.wasm: ${response.status}`);
  const program = await WebAssembly.compile(await response.arrayBuffer());
  return {
    draw(kind, form, cups) {
      // The program has 1 MB and never frees it, so each drawing gets a new one.
      const { memory, draw } = new WebAssembly.Instance(program).exports as LiveExports;
      const result = memory.buffer.byteLength, values = result + 64;
      memory.grow(1);
      new Float64Array(memory.buffer, values, cups.length).set(cups);
      const start = performance.now();
      draw(result, BigInt(kind), BigInt(FORMS[form]), values, BigInt(cups.length));
      const milliseconds = performance.now() - start;
      const record = new DataView(memory.buffer, result);
      return { text: new TextDecoder().decode(new Uint8Array(memory.buffer, record.getUint32(0, true), Number(record.getBigInt64(8, true)))), milliseconds };
    }
  };
}
