import { Component, effect, signal } from '@angular/core';
import { initialUserProfile, UserProfile, userProfileSchema } from './user-profile.form';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-user-profile-form',
  imports: [FormField],
  templateUrl: './user-profile-form.html',
  styleUrl: './user-profile-form.scss',
})
export class UserProfileForm {


  userProfile = signal<UserProfile>(initialUserProfile);
  userProfileForm = form(this.userProfile, userProfileSchema);


  eff = effect(() => {
    console.log(this.userProfileForm().value());
  });

  removeSocialLink(index: number) {
    const updatedLinks = this.userProfile().socialLinks.filter((_, i) => i !== index);
    this.userProfileForm.socialLinks().value.set(updatedLinks);
  }
  
}
