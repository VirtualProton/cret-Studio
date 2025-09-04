import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScrollTo {
  private scrollToIdSource = new Subject<string>();
  public  scrollToId$ = this.scrollToIdSource.asObservable();

  triggerScroll(id: string) {
    this.scrollToIdSource.next(id);
  }
}
