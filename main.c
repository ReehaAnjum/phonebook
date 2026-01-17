#include <stdio.h>
#include <stdlib.h>
#include "phonebook.h"

int main() {
    int choice;

    while (1) {
        printf("\n=========================");
        printf("\n     PHONEBOOK MENU");
        printf("\n=========================");
        printf("\n1. Add Contact");
        printf("\n2. View Contacts");
        printf("\n3. Search Contact");
        printf("\n4. Update Contact");
        printf("\n5. Delete Contact");
        printf("\n6. Exit");
        printf("\nEnter your choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1: addContact(); break;
            case 2: viewContacts(); break;
            case 3: searchContact(); break;
            case 4: updateContact(); break;
            case 5: deleteContact(); break;
            case 6: 
                printf("\nExiting Phonebook. Thank you!\n");
                exit(0);
            default:
                printf("\nInvalid choice! Try again.\n");
        }
    }

    return 0;
}
