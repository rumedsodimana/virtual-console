#include "console.h"

#include <stdio.h>
#include <string.h>

/*
 * virtual-console: a minimal interactive command REPL.
 *
 * Reads a line at a time from stdin, parses it into a command, and dispatches
 * it. The prompt is suppressed when stdin is not a terminal so the program can
 * be driven from a pipe or test harness.
 */
int main(void)
{
    char line[VC_MAX_LINE];
    vc_command cmd;

    puts("virtual-console 0.1.0 - type 'help' for commands, 'exit' to quit");

    for (;;) {
        fputs("vc> ", stdout);
        fflush(stdout);

        if (fgets(line, sizeof(line), stdin) == NULL) {
            /* EOF (e.g. Ctrl-D or end of piped input): exit cleanly. */
            fputc('\n', stdout);
            break;
        }

        /* Strip the trailing newline left by fgets, if present. */
        size_t len = strlen(line);
        if (len > 0 && line[len - 1] == '\n') {
            line[len - 1] = '\0';
        }

        vc_parse(line, &cmd);
        if (vc_dispatch(&cmd) != 0) {
            break;
        }
    }

    return 0;
}
