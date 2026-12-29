#include <cmath>
#include <cstdio>
int main(){for(int i=0;i<192;i++){double a=i*M_PI/96; for(int y=0;y<360;y++)for(int x=0;x<640;x++){double u=x+y*.53-520-115*sin(a),k=35*exp(-u*u/4300.)+15*exp(-(u-96)*(u-96)/550.);putchar((int)(k*(1-y/390.)*(1+cos(a)*.48)));}}}
