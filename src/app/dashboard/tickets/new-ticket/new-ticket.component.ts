import { Component, ElementRef, viewChild, ViewChild } from '@angular/core';
import { ButtonComponent } from '../../../shared/button/button.component';
import { ControlComponent } from '../../../shared/control/control.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent {
  // We can use Two way bindiing via ngModel to get input enterev valuesa 

  // @ViewChild('form') private form?: ElementRef<HTMLFormElement>;
  private form = viewChild.required<ElementRef<HTMLFormElement>>('form');

  // onSubmit(titleInput: HTMLInputElement, textInput:HTMLTextAreaElement,form:HTMLFormElement){
  onSubmit(titleInput: HTMLInputElement, textInput:HTMLTextAreaElement){
    console.log(titleInput.value)
    console.log(textInput.value)
    this.form().nativeElement.reset();
  }

}
