import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  email: String = '';
  updateEmail(event : Event ){
    const src = event.target as HTMLInputElement;
    this.email = src.value ;
  }
}
