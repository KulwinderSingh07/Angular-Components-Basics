import { Component, DestroyRef, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css',
  host:{
    class:"status"
  }
})
export class ServerStatusComponent  implements OnInit{
  currentStatus="online"
  private interval?: ReturnType<typeof setInterval>;
  private destroyRef=inject(DestroyRef)

  ngOnInit(): void {
      console.log(" NG on inited")

      this.interval=setInterval(()=>{
        const rnd= Math.random();
        if(rnd<0.5) this.currentStatus='online';
        else if(rnd <0.5) this.currentStatus='offline'
        else this.currentStatus='unknown'
      },5000)
      
      // An observer is created this is an alternative to ngOnDestroy()
      this.destroyRef.onDestroy(()=>{
        clearTimeout(this.interval)
      })
  }

  ngAfterViewInit(): void {
    console.log('After View Init')
  }

  // ngOnDestroy(): void {
  //   clearTimeout(this.interval)
  // }
}
