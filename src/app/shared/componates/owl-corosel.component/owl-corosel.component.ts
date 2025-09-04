import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-owl-corosel',
  standalone: true,
  imports: [CommonModule, CarouselModule],
  templateUrl: './owl-corosel.component.html',
  styleUrl: './owl-corosel.component.scss'
})
export class OwlCoroselComponent {
  feedbacks: { logo: string; icon: string; quote: SafeHtml; author: string; role: string; rating: number[] }[];
  constructor(private sanitizer: DomSanitizer) {
    this.feedbacks = [
      {
        logo: 'assets/images/logo/p_logo_07.png',
        icon: 'assets/images/icon/icon_04.svg',
        quote: this.sanitizer.bypassSecurityTrustHtml(
          `The team turned our ideas into <span style="color: #FD05F3;">something incredible</span>. Highly recommend their services!`
        ),
        author: 'Rashed kabir',
        role: 'Founder, Moboro',
        rating: [1, 2, 3, 4, 5]
      },
      {
        logo: 'assets/images/logo/p_logo_08.png',
        icon: 'assets/images/icon/icon_04.svg',
        quote: this.sanitizer.bypassSecurityTrustHtml(
          `Working with Cret Studio was <span style="color: #5AD95F;">amazing and effortless</span>. They really understood our vision.`
        ),
        author: 'Manoj Singh',
        role: 'Manager, Baked',
        rating: [1, 2, 3, 4, 5]
      }
    ];
  }
  @Input() bgColor: string = 'bg-white';
  
  customOptions: OwlOptions = {
    loop: true,
    margin: 10,
    nav: false,
    dots: false,
    responsive: {
      0: { items: 1 },
      600: { items: 3 },
      1000: { items: 6 }
    },
    slideBy: 6,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true
  };

}
