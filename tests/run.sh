#!/bin/sh
# Minimal smoke test for the virtual-console REPL.
# Drives the binary over a pipe and checks a few command outputs.
set -eu

BIN="${BIN:-./vc}"

if [ ! -x "$BIN" ]; then
    echo "error: $BIN not found; run 'make' first" >&2
    exit 1
fi

fail=0

check() {
    description="$1"
    input="$2"
    expected="$3"
    actual="$(printf '%s\n' "$input" | "$BIN" 2>&1)"
    if printf '%s' "$actual" | grep -qF "$expected"; then
        echo "ok - $description"
    else
        echo "FAIL - $description"
        echo "    expected to contain: $expected"
        echo "    got: $actual"
        fail=1
    fi
}

check "echo prints its arguments" "echo hello world" "hello world"
check "version reports the version" "version" "virtual-console 0.1.0"
check "help lists commands" "help" "echo [args...]"
check "unknown command is reported" "bogus" "unknown command: bogus"

if [ "$fail" -eq 0 ]; then
    echo "All tests passed."
else
    echo "Some tests failed." >&2
    exit 1
fi
