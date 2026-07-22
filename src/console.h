#ifndef VC_CONSOLE_H
#define VC_CONSOLE_H

#include <stddef.h>

/* Maximum length of a single input line, including the null terminator. */
#define VC_MAX_LINE 1024

/* Maximum number of whitespace-separated arguments in a command line. */
#define VC_MAX_ARGS 64

/*
 * A parsed command: argv points at argc null-terminated tokens carved out of
 * the caller-owned buffer. The console never allocates for tokens.
 */
typedef struct {
    int argc;
    char *argv[VC_MAX_ARGS];
} vc_command;

/*
 * Split `line` in place into tokens on ASCII whitespace, storing the result in
 * `cmd`. `line` is modified (null terminators inserted). Returns the number of
 * tokens found, which is also stored in cmd->argc. Tokens beyond VC_MAX_ARGS
 * are ignored.
 */
int vc_parse(char *line, vc_command *cmd);

/*
 * Execute a parsed command. Returns 0 to continue the REPL and a non-zero exit
 * request code when the session should end (e.g. the `exit`/`quit` commands).
 * An empty command (argc == 0) is a no-op that returns 0.
 */
int vc_dispatch(const vc_command *cmd);

#endif /* VC_CONSOLE_H */
