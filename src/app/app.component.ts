import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'rxjs-training';

  public constructor(){

    let observer: Observable<string> = new Observable(subscriber => {
       setInterval( () => {
        subscriber.next("A");
        subscriber.next("B");
        subscriber.next("C");
       // subscriber.complete();
       }, 1000);

      });

    observer.subscribe(
       (x) => console.log(x),
       null,
       () => console.log('terminé')
    );

  }



}
