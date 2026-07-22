#include "console.h"

#include <ctype.h>
#include <stdio.h>
#include <string.h>

#define VC_VERSION "0.1.0"

/* Sentinel returned by vc_dispatch to ask the REPL to stop. */
#define VC_EXIT_REQUESTED 1

int vc_parse(char *line, vc_command *cmd)
{
    cmd->argc = 0;

    char *p = line;
    while (*p != '\0' && cmd->argc < VC_MAX_ARGS) {
        /* Skip leading whitespace. */
        while (*p != '\0' && isspace((unsigned char)*p)) {
            *p = '\0';
            p++;
        }
        if (*p == '\0') {
            break;
        }

        /* Record the start of a token and advance to its end. */
        cmd->argv[cmd->argc++] = p;
        while (*p != '\0' && !isspace((unsigned char)*p)) {
            p++;
        }
    }

    return cmd->argc;
}

static void cmd_help(void)
{
    puts("virtual-console commands:");
    puts("  help            Show this help text");
    puts("  echo [args...]  Print the arguments back");
    puts("  version         Show the console version");
    puts("  exit | quit     Leave the console");
}

static void cmd_echo(const vc_command *cmd)
{
    for (int i = 1; i < cmd->argc; i++) {
        if (i > 1) {
            fputc(' ', stdout);
        }
        fputs(cmd->argv[i], stdout);
    }
    fputc('\n', stdout);
}

int vc_dispatch(const vc_command *cmd)
{
    if (cmd->argc == 0) {
        return 0;
    }

    const char *name = cmd->argv[0];

    if (strcmp(name, "help") == 0) {
        cmd_help();
    } else if (strcmp(name, "echo") == 0) {
        cmd_echo(cmd);
    } else if (strcmp(name, "version") == 0) {
        puts("virtual-console " VC_VERSION);
    } else if (strcmp(name, "exit") == 0 || strcmp(name, "quit") == 0) {
        return VC_EXIT_REQUESTED;
    } else {
        fprintf(stderr, "unknown command: %s (try 'help')\n", name);
    }

    return 0;
}
