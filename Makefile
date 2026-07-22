CC      ?= cc
CFLAGS  ?= -std=c11 -Wall -Wextra -O2
BIN      = vc
SRC      = src/main.c src/console.c

.PHONY: all clean test

all: $(BIN)

$(BIN): $(SRC) src/console.h
	$(CC) $(CFLAGS) -o $(BIN) $(SRC)

test: $(BIN)
	./tests/run.sh

clean:
	rm -f $(BIN)
