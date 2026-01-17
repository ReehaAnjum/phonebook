#ifndef PHONEBOOK_H
#define PHONEBOOK_H

struct Contact {
    char name[50];
    char phone[15];
    char email[50];
};

void addContact();
void viewContacts();
void searchContact();
void updateContact();
void deleteContact();

#endif
