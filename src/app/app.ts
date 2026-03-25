import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SubscribeForm } from "./subscribe-form/subscribe-form";
import { UserProfileForm } from "./user-profile-form/user-profile-form";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SubscribeForm, UserProfileForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('AngularFeaturesTest');
}
