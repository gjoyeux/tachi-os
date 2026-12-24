// Host-only regression harness. No USB or hardware access.
#include <assert.h>
#include <stdlib.h>
#include <stdio.h>
#define task void
#define main runBench
#define false 0
#define OUT_B 2
#define OUT_C 4
#define OUT_BC 6
#define BTNRIGHT 1
#define LCD_LINE1 1
#define LCD_LINE3 3
#define TextOut(x,y,s) ((void)0)
#define ClearScreen() ((void)0)
static int ms, started, running, stops, failure, mask, releaseAt;
static int ButtonPressed(int button,int unused){return ms>=10 && ms<releaseAt;}
static void Wait(int n){ms+=n;assert(ms<8000);}
static int CurrentTick(void){return ms;}
static int MotorRotationCount(int port){
 int t=(mask&port)&&ms>failure?failure:ms;
 return (port==OUT_B?1:-1)*t/10;
}
static void OnFwd(int ports,int power){
 assert(!started && ports==OUT_BC && power==15 && ms<releaseAt);
 started=ms; running=1;
}
static void Off(int ports){assert(ports==OUT_BC);if(running)stops=ms;running=0;}
#include "MotorCheck.nxc"
#undef main
int main(void){
 int cases=0;
 for(mask=0;mask<=6;mask+=2){
  for(failure=10;failure<=2010;failure+=10){
   for(releaseAt=210;releaseAt<=3210;releaseAt+=500){
    started=running=ms=stops=0;
    runBench();
    int end=releaseAt<2010?releaseAt:2010;
    if(mask && failure+400<end)end=failure+400;
    assert(started==10 && !running && stops<=end && stops>=end-20);
    cases++;
   }
  }
 }
 printf("%d motor loop cases OK\n",cases);
}
