# virtual-console

A super computer like program running on multiple network that can run, host and Scaleble application.

## Status

Early scaffolding. This currently provides a minimal interactive command
console (REPL) that serves as the entry point for the project.

## Build

```sh
make
```

This produces a `vc` binary.

## Run

```sh
./vc
```

Available commands:

| Command          | Description                    |
| ---------------- | ------------------------------ |
| `help`           | Show the command list          |
| `echo [args...]` | Print the arguments back       |
| `version`        | Show the console version       |
| `exit` / `quit`  | Leave the console              |

The console can also be driven non-interactively:

```sh
printf 'version\necho hi\n' | ./vc
```

## Test

```sh
make test
```
