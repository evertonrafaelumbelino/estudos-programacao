#include <stdio.h>

int main() {
    float valor;

    scanf("%f", &valor);
    if (valor>500) {
        printf("%.2f", valor-(valor*0.15));
    } else if (valor>=200 && valor<=500) {
        printf("%.2f", valor-(valor*0.10));
    } else {
        printf("%.2f", valor);
    }
}
