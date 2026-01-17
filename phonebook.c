#include <stdio.h>
#include <string.h>
#include "phonebook.h"

// Add Contact
void addContact() {
    FILE *fp;
    struct Contact c;

    fp = fopen("contacts.dat", "ab");
    if (fp == NULL) {
        printf("Error opening file!\n");
        return;
    }

    printf("\nEnter Name: ");
    scanf(" %[^\n]", c.name);

    printf("Enter Phone: ");
    scanf("%s", c.phone);

    printf("Enter Email: ");
    scanf("%s", c.email);

    fwrite(&c, sizeof(c), 1, fp);
    fclose(fp);

    printf("\nContact added successfully!\n");
}

// View Contacts
void viewContacts() {
    FILE *fp;
    struct Contact c;
    int found = 0;

    fp = fopen("contacts.dat", "rb");
    if (fp == NULL) {
        printf("\nNo contacts found.\n");
        return;
    }

    printf("\n--- CONTACT LIST ---\n");

    while (fread(&c, sizeof(c), 1, fp)) {
        printf("\nName  : %s", c.name);
        printf("\nPhone : %s", c.phone);
        printf("\nEmail : %s\n", c.email);
        printf("------------------------");
        found = 1;
    }

    fclose(fp);

    if (!found)
        printf("\nNo contacts to display.\n");
}

// Search Contact
void searchContact() {
    FILE *fp;
    struct Contact c;
    char searchName[50];
    int found = 0;

    fp = fopen("contacts.dat", "rb");
    if (fp == NULL) {
        printf("\nFile not found.\n");
        return;
    }

    printf("\nEnter name to search: ");
    scanf(" %[^\n]", searchName);

    while (fread(&c, sizeof(c), 1, fp)) {
        if (strcmp(c.name, searchName) == 0) {
            printf("\nContact Found!");
            printf("\nName  : %s", c.name);
            printf("\nPhone : %s", c.phone);
            printf("\nEmail : %s\n", c.email);
            found = 1;
            break;
        }
    }

    fclose(fp);

    if (!found)
        printf("\nContact not found.\n");
}

// Update Contact
void updateContact() {
    FILE *fp;
    struct Contact c;
    char name[50];
    int found = 0;

    fp = fopen("contacts.dat", "rb+");
    if (fp == NULL) {
        printf("\nFile not found.\n");
        return;
    }

    printf("\nEnter name to update: ");
    scanf(" %[^\n]", name);

    while (fread(&c, sizeof(c), 1, fp)) {
        if (strcmp(c.name, name) == 0) {
            printf("Enter new phone: ");
            scanf("%s", c.phone);

            printf("Enter new email: ");
            scanf("%s", c.email);

            fseek(fp, -sizeof(c), SEEK_CUR);
            fwrite(&c, sizeof(c), 1, fp);

            printf("\nContact updated successfully!\n");
            found = 1;
            break;
        }
    }

    fclose(fp);

    if (!found)
        printf("\nContact not found.\n");
}

// Delete Contact
void deleteContact() {
    FILE *fp, *temp;
    struct Contact c;
    char name[50];
    int found = 0;

    fp = fopen("contacts.dat", "rb");
    temp = fopen("temp.dat", "wb");

    if (fp == NULL || temp == NULL) {
        printf("\nError opening file.\n");
        return;
    }

    printf("\nEnter name to delete: ");
    scanf(" %[^\n]", name);

    while (fread(&c, sizeof(c), 1, fp)) {
        if (strcmp(c.name, name) != 0) {
            fwrite(&c, sizeof(c), 1, temp);
        } else {
            found = 1;
        }
    }

    fclose(fp);
    fclose(temp);

    remove("contacts.dat");
    rename("temp.dat", "contacts.dat");

    if (found)
        printf("\nContact deleted successfully!\n");
    else
        printf("\nContact not found.\n");
}
