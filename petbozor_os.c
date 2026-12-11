/*
 * PETBOZOR OS - Fayl tizimi bilan ishlashga asoslangan C konsol dasturi
 * Mavzu: Operatsion tizimlarda fayllarni boshqarish
 * Imkoniyatlar: e'lon qo'shish, ko'rish, qidirish, o'chirish va zaxira nusxa.
 * Ma'lumotlar pets_db.txt faylida saqlanadi.
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

#define DB_FILE "pets_db.txt"
#define TEMP_FILE "pets_tmp.txt"
#define BACKUP_FILE "pets_backup.txt"
#define MAX_LINE 512
#define MAX_TITLE 120
#define MAX_CATEGORY 40
#define MAX_CITY 60

typedef struct {
    int id;
    char title[MAX_TITLE];
    char category[MAX_CATEGORY];
    char city[MAX_CITY];
    double price;
} Pet;

static void trim_newline(char *s) {
    size_t n = strlen(s);
    while (n > 0 && (s[n - 1] == '\n' || s[n - 1] == '\r')) s[--n] = '\0';
}

static void read_text(const char *prompt, char *out, size_t size) {
    printf("%s", prompt);
    if (!fgets(out, (int)size, stdin)) { out[0] = '\0'; return; }
    trim_newline(out);
}

static int read_int(const char *prompt) {
    char buf[64], *end;
    long value;
    for (;;) {
        read_text(prompt, buf, sizeof(buf));
        value = strtol(buf, &end, 10);
        while (isspace((unsigned char)*end)) end++;
        if (buf[0] && *end == '\0' && value >= 0 && value <= 2147483647L) return (int)value;
        puts("Xato: butun son kiriting.");
    }
}

static double read_price(void) {
    char buf[64], *end;
    double value;
    for (;;) {
        read_text("Narxi (so'm): ", buf, sizeof(buf));
        value = strtod(buf, &end);
        while (isspace((unsigned char)*end)) end++;
        if (buf[0] && *end == '\0' && value >= 0) return value;
        puts("Xato: narxni musbat son sifatida kiriting.");
    }
}

static int next_id(void) {
    FILE *fp = fopen(DB_FILE, "r");
    char line[MAX_LINE];
    int id, max_id = 0;
    if (!fp) return 1;
    while (fgets(line, sizeof(line), fp)) {
        if (sscanf(line, "%d|", &id) == 1 && id > max_id) max_id = id;
    }
    fclose(fp);
    return max_id + 1;
}

static int parse_pet(const char *line, Pet *p) {
    return sscanf(line, "%d|%119[^|]|%39[^|]|%59[^|]|%lf",
                  &p->id, p->title, p->category, p->city, &p->price) == 5;
}

static void print_pet(const Pet *p) {
    printf("\nID: %d\nNomi: %s\nKategoriya: %s\nShahar: %s\nNarxi: %.0f so'm\n",
           p->id, p->title, p->category, p->city, p->price);
    puts("----------------------------------------");
}

static void add_pet(void) {
    Pet p;
    FILE *fp;
    p.id = next_id();
    puts("\n--- Yangi e'lon qo'shish ---");
    read_text("Hayvon / e'lon nomi: ", p.title, sizeof(p.title));
    read_text("Kategoriya (Itlar/Mushuklar/Qushlar...): ", p.category, sizeof(p.category));
    read_text("Shahar: ", p.city, sizeof(p.city));
    p.price = read_price();
    if (!p.title[0] || !p.category[0] || !p.city[0] || strchr(p.title, '|') || strchr(p.category, '|') || strchr(p.city, '|')) {
        puts("Maydonlar bo'sh bo'lmasin va | belgisi ishlatilmasin. E'lon saqlanmadi.");
        return;
    }
    fp = fopen(DB_FILE, "a");
    if (!fp) { perror("Bazani ochib bo'lmadi"); return; }
    fprintf(fp, "%d|%s|%s|%s|%.2f\n", p.id, p.title, p.category, p.city, p.price);
    if (fclose(fp) != 0) { perror("Faylni yopishda xato"); return; }
    printf("E'lon muvaffaqiyatli saqlandi. ID: %d\n", p.id);
}

static void list_pets(void) {
    FILE *fp = fopen(DB_FILE, "r");
    char line[MAX_LINE];
    Pet p;
    int count = 0;
    if (!fp) { puts("Hozircha e'lonlar yo'q. Birinchi e'lonni qo'shing."); return; }
    puts("\n========== PETBOZOR E'LONLARI ==========");
    while (fgets(line, sizeof(line), fp)) {
        if (parse_pet(line, &p)) { print_pet(&p); count++; }
    }
    fclose(fp);
    printf("Jami e'lonlar: %d\n", count);
}

static void search_pet(void) {
    char key[MAX_TITLE], line[MAX_LINE];
    FILE *fp = fopen(DB_FILE, "r");
    Pet p;
    int found = 0;
    if (!fp) { puts("E'lonlar bazasi hali yaratilmagan."); return; }
    read_text("Qidiriladigan nom yoki kategoriya: ", key, sizeof(key));
    if (!key[0]) { puts("Qidiruv matni bo'sh."); fclose(fp); return; }
    puts("\n--- Qidiruv natijalari ---");
    while (fgets(line, sizeof(line), fp)) {
        if (parse_pet(line, &p) && (strstr(p.title, key) || strstr(p.category, key))) {
            print_pet(&p); found++;
        }
    }
    fclose(fp);
    if (!found) puts("Mos e'lon topilmadi. (Qidiruv katta-kichik harfni farqlaydi.)");
}

static void delete_pet(void) {
    FILE *in = fopen(DB_FILE, "r"), *out;
    char line[MAX_LINE];
    Pet p;
    int target, deleted = 0;
    if (!in) { puts("O'chirish uchun e'lon mavjud emas."); return; }
    target = read_int("O'chiriladigan e'lon ID raqami: ");
    out = fopen(TEMP_FILE, "w");
    if (!out) { perror("Vaqtinchalik fayl yaratilmadi"); fclose(in); return; }
    while (fgets(line, sizeof(line), in)) {
        if (parse_pet(line, &p) && p.id == target) deleted = 1;
        else fputs(line, out);
    }
    fclose(in);
    if (fclose(out) != 0) { perror("Vaqtinchalik faylni yopishda xato"); remove(TEMP_FILE); return; }
    if (deleted) {
        if (remove(DB_FILE) != 0 || rename(TEMP_FILE, DB_FILE) != 0) {
            perror("Bazani yangilashda xato");
            puts("Vaqtinchalik ma'lumot pets_tmp.txt faylida qolgan bo'lishi mumkin.");
        } else printf("ID %d bo'lgan e'lon o'chirildi.\n", target);
    } else {
        remove(TEMP_FILE);
        puts("Bunday ID topilmadi.");
    }
}

static void backup_database(void) {
    FILE *src = fopen(DB_FILE, "rb"), *dst;
    int ch;
    if (!src) { puts("Zaxiralash uchun baza mavjud emas."); return; }
    dst = fopen(BACKUP_FILE, "wb");
    if (!dst) { perror("Zaxira faylini yaratib bo'lmadi"); fclose(src); return; }
    while ((ch = fgetc(src)) != EOF) {
        if (fputc(ch, dst) == EOF) { perror("Zaxira yozishda xato"); fclose(src); fclose(dst); return; }
    }
    fclose(src);
    if (fclose(dst) == 0) printf("Zaxira nusxa yaratildi: %s\n", BACKUP_FILE);
    else perror("Zaxira faylini yopishda xato");
}

int main(void) {
    int choice;
    puts("========================================");
    puts("       PETBOZOR OS - C FILE MANAGER");
    puts("========================================");
    do {
        puts("\n1. E'lonlarni ko'rish");
        puts("2. Yangi e'lon qo'shish");
        puts("3. E'lon qidirish");
        puts("4. E'lonni o'chirish");
        puts("5. Baza uchun zaxira nusxa yaratish");
        puts("0. Chiqish");
        choice = read_int("Tanlovingiz: ");
        switch (choice) {
            case 1: list_pets(); break;
            case 2: add_pet(); break;
            case 3: search_pet(); break;
            case 4: delete_pet(); break;
            case 5: backup_database(); break;
            case 0: puts("Dastur yakunlandi. Xayr!"); break;
            default: puts("Noto'g'ri tanlov. 0-5 oralig'ida kiriting.");
        }
    } while (choice != 0);
    return 0;
}
