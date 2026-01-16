#include <stdio.h>

int main() {
    int idade;

    scanf("%d", &idade);
    if(idade>=0 && idade<=12) {
        printf("Criança");
    } else if(idade>=13 && idade<=17) {
        printf("Adolescente");
    } else if(idade>=18 && idade<=60) {
        printf("Adulto");
    } else {
        printf("Idoso");
    }
}
