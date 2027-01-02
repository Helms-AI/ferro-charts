# Install Ferro Charts

Add the library to a Ferro project with one command.

## Add it to a project

Run this in the folder that holds your `package.ferro`:

```sh
ferro pkg add github:Helms-AI/ferro-charts --path src/charts --tag v0.5.1
```

The reply is `added charts (2 locked)`. The second package is `theme`, which holds the colours. `package.lock` records the exact version of both, so commit that file.

## Start a new project

```sh
ferro new my-charts && cd my-charts && ferro pkg add github:Helms-AI/ferro-charts --path src/charts --tag v0.5.1
```

Then [make your first chart](first-chart).

## Get Ferro

You need Ferro 0.5.2. On a Mac with Apple silicon:

```sh
mkdir -p ~/.local/bin && curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.5.2/ferro-v0.5.2-macos-arm64.tar.gz | tar -xz -C ~/.local/bin ferro ferro-pkg && ~/.local/bin/ferro --version
```

On Linux with an Intel or AMD processor:

```sh
mkdir -p ~/.local/bin && curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.5.2/ferro-v0.5.2-linux-x86_64.tar.gz | tar -xz -C ~/.local/bin ferro ferro-pkg && ~/.local/bin/ferro --version
```

The last line of the reply is the version. If your shell can’t find `ferro` later, add `~/.local/bin` to your `PATH`.

## Remove it

```sh
ferro pkg remove charts
```
