#include <stdio.h>

int main() {
    int n;
    int i = 0;
    int s = 0;

    scanf("%d", &n);
    if (n%2 != 0) {
       while (i<n) {
            i = i+2;
           s = s+(n-i);
           /*if (si<=0) {
                return s;
           }*/
           printf("%d\n", s);
       }
    }
}
