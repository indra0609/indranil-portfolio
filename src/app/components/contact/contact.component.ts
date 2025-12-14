import { Component, AfterViewInit} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-contact',
  imports: [CommonModule,MatIconModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  pageTitle = 'Get In Touch';
  pageSubtitle = 'Feel free to reach out for opportunities or collaboration';

  contactInfo = [
    {
      icon: 'location_on',
      title: 'Location',
      value: 'Permanent: Kolkata, West Bengal | Current: Mumbai, Maharashtra'
    },
    {
      icon: 'phone',
      title: 'Phone',
      value: '+91-7063080851'
    },
    {
      icon: 'email',
      title: 'Email',
      value: 'indra76ju@gmail.com'
    }
  ];

  contactForm: FormGroup;

constructor(private fb: FormBuilder) {
  this.contactForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [
      Validators.required,
      Validators.pattern(/^[6-9]\d{9}$/)
    ]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });
}

get f() {
  return this.contactForm.controls;
}

/* ===== COMMON VALIDATION ===== */
private isFormValid(): boolean {
  if (this.contactForm.invalid) {
    this.contactForm.markAllAsTouched();
    return false;
  }
  return true;
}

/* ===== SEND VIA WHATSAPP ===== */
sendWhatsApp(): void {
  if (!this.isFormValid()) return;

  const { fullName, email, mobile, message } = this.contactForm.value;

  const whatsappMessage = encodeURIComponent(
    `Name: ${fullName}\nEmail: ${email}\nMobile: ${mobile}\n\nMessage:\n${message}`
  );

  const phone = '917063080851'; // with country code, no +

  window.open(
    `https://wa.me/${phone}?text=${whatsappMessage}`,
    '_blank'
  );

  this.contactForm.reset();
}

/* ===== SEND VIA EMAIL ===== */
sendEmail(): void {
  if (!this.isFormValid()) return;

  const { fullName, email, mobile, message } = this.contactForm.value;

  const subject = encodeURIComponent('Contact from Portfolio Website');
  const body = encodeURIComponent(
    `Name: ${fullName}\nEmail: ${email}\nMobile: ${mobile}\n\nMessage:\n${message}`
  );

  window.location.href =
    `mailto:indra76ju@gmail.com?subject=${subject}&body=${body}`;

  this.contactForm.reset();
}

}
