# Run the library in a browser

The front page draws its chart with Ferro Charts, compiled to WebAssembly. Here is how.

You rarely need this. A server, a build step or a command-line program can write the finished picture, and the page then needs no code. Do it only when visitors change the numbers.

## What it takes

Ferro 0.5.2 can’t compile the whole library for `wasm32` by itself. Several types have a method with the same name, and the compiler gives them one name in the result. This site works around it in three steps:

1. Ask Ferro for its LLVM output: `ferro build . --target wasm32 -o live.o --emit-llvm live.ll`. The command reports an error, and still writes `live.ll`.
2. Give each of those methods its own name in `live.ll`.
3. Compile that file with `clang` and link it with `wasm-ld`.

The library itself does not change. The result is an 82 KB module with seven kinds of chart and all three outputs.

## Files

- [live.wasm](/wasm/live.wasm) is the module.
- `ferro/live.ferro` in the source of this site is the program.
- `src/library.ts` loads it and reads the text it returns.

## Know this first

The program gets 1 MB of memory and never frees it. This site starts a new copy of the program for each drawing, which takes less than a millisecond. This is how version 0.5.2 works, and a later version may differ.
