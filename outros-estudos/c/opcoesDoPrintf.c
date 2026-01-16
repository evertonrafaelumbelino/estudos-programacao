#include <stdio.h>

int main() {
    /*
        Caracteres especiais:
        \n: Nova Linha
        \t: Tabulação
        \\: Barra invertida
        %%: Porcento

        Alinhamento:
        %[x]d: Alinhamento a direita com x espaços
        %-[x]d: Alinhamento a esquerda com x espaços
        %0[x]d: Alinhamento a direita com x espaços e completa com zeros

        Definir precisão:
        %.[x]f: Define precisão como x

        Imprimir inteiro em Hexadecimal ou Octal:
        %o: Octal
        %x: Hexadecimal em minúsculo
        %X: Hexadecimal em maiúsculo
    */
    int a=26;
    printf("%X\n", a);
}
