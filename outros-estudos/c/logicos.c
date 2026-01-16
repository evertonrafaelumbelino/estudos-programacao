#include <stdio.h>

/*
    Operador E - &&
    Operador OU - ||

    Na precedência, primeiro é o E depois o OU.
*/

int main() {
    if ((2<1) && (2<1) || (1<2)) {
        printf("Entrou no IF");
    }
    /*int x;
    scanf("%d", &x);

    if (x%2 == 0 || x>0) {
        printf("Par ou positivo");
    }*/
}
