import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-about',
  imports: [FormsModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  name = '';
  message = '';
  lastSubmitted: string | null = null;

  submit() {
    const name = this.name.trim();
    const message = this.message.trim();

    if (!name || !message) return;

    this.lastSubmitted = name;
    alert('Submitted (for demo). We will send to API later.');

    this.name = '';
    this.message = '';
  }
}
