CC = gcc
CFLAGS = -std=c11 -Wall -Wextra -pedantic -O2
TARGET = petbozor_os

all: $(TARGET)

$(TARGET): petbozor_os.c
	$(CC) $(CFLAGS) petbozor_os.c -o $(TARGET)

clean:
	rm -f $(TARGET) $(TARGET).exe pets_db.txt pets_tmp.txt pets_backup.txt

.PHONY: all clean
