import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE } from '../../core/portfolio.data';
import { ToastService } from '../../core/toast.service';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [RevealDirective, MagneticDirective],
  templateUrl: './contact.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  protected readonly profile = PROFILE;
  protected readonly mailto = `mailto:${PROFILE.email}?subject=Inquiry%20via%20Portfolio`;
  protected readonly gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent('Inquiry via Portfolio')}`;
  protected readonly words = ['Let’s', 'build', 'something', 'together.'];
  private readonly toast = inject(ToastService);

  protected handleEmailClick(event: MouseEvent): void {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
      (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 640px)').matches);

    if (isMobile) {
      window.location.href = this.mailto;
    } else {
      event.preventDefault();
      window.open(this.gmailUrl, '_blank', 'noopener,noreferrer');
    }
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      this.toast.show('Email address copied');
    } catch {
      this.toast.show('Copy failed: ' + PROFILE.email);
    }
  }
}
