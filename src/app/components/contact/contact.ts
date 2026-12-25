import { Component } from '@angular/core';

import { RevealDirective } from '../../shared/reveal.directive';
import { SpotlightDirective } from '../../shared/spotlight.directive';

type SocialIcon = 'linkedin' | 'github' | 'naukri' | 'indeed';

interface ContactItem {
  label: string;
  value: string;
  icon: 'phone' | 'mail' | 'pin';
  href: string;
  external: boolean;
}

interface Social {
  name: string;
  handle: string;
  url: string;
  icon: SocialIcon;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RevealDirective, SpotlightDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly resumeUrl = 'assets/document/Gokulakannan_A_Software_Engineer_Resume.pdf';
  protected readonly resumeFileName = 'Gokulakannan_A_Software_Engineer_Resume.pdf';
  protected readonly whatsappUrl = 'https://wa.me/919150152227';
  protected readonly emailUrl = 'mailto:kannan231600@gmail.com';
  protected readonly year = new Date().getFullYear();

  protected readonly contactItems: ContactItem[] = [
    { label: 'Phone', value: '+91 9150152227', icon: 'phone', href: 'tel:+919150152227', external: false },
    { label: 'Email', value: 'kannan231600@gmail.com', icon: 'mail', href: 'mailto:kannan231600@gmail.com', external: false },
    {
      label: 'Location',
      value: 'Chrompet, Chennai, Tamil Nadu, India',
      icon: 'pin',
      href: 'https://maps.google.com/?q=Chennai,Tamil+Nadu,India',
      external: true,
    },
  ];

  protected readonly socials: Social[] = [
    { name: 'LinkedIn', handle: 'in/gokulakannan03', url: 'https://linkedin.com/in/gokulakannan03', icon: 'linkedin' },
    { name: 'GitHub', handle: '@Kannan-Dev-01', url: 'https://github.com/Kannan-Dev-01', icon: 'github' },
    { name: 'Naukri', handle: 'View profile', url: 'https://naukri.com', icon: 'naukri' },
    { name: 'Indeed', handle: 'View profile', url: 'https://indeed.com', icon: 'indeed' },
  ];
}
