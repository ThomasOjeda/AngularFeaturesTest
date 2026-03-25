import { Component, effect, signal } from '@angular/core';
import { initialData, Subscription, subscriptionSchema } from './subscription';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-subscribe-form',
  imports: [FormField],
  templateUrl: './subscribe-form.html',
  styleUrl: './subscribe-form.scss',
})
export class SubscribeForm {

  subscribeModel = signal<Subscription>(initialData);
  subscribeForm = form(this.subscribeModel, subscriptionSchema);

  eff = effect(() => {
    console.log(this.subscribeForm().value());
  });

  submitForm(event: MouseEvent) {
    event.preventDefault();
  }
}
