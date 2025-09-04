import { Component, OnInit, OnDestroy } from '@angular/core';
import { GetHeaderByTypeComponent } from "../../shared/componates/get-header-by-type/get-header-by-type.component";
import { GetFooterByTypeComponent } from "../../shared/componates/get-footer-by-type/get-footer-by-type.component";
// import { DigitalAgencyHeaderComponent } from "../../shared/componates/get-header-by-type/headers/digital-agency-header/digital-agency-header.component";
import { RouterModule } from '@angular/router';
import { LayoutType } from '../../shared/types/layout-type';
import { Subscription } from 'rxjs';
import { ScrollTo } from '../../services/scrollTo/scroll-to';

@Component({
  selector: 'app-home-sweet-home',
  imports: [GetHeaderByTypeComponent, GetFooterByTypeComponent, RouterModule],
  templateUrl: './home-sweet-home.html',
  styleUrl: './home-sweet-home.scss'
})
export class HomeSweetHome implements OnInit, OnDestroy {
  allLayout = LayoutType;
  private sub!: Subscription;
  constructor(private scrollService: ScrollTo) {}
  ngOnInit() {

    this.sub = this.scrollService.scrollToId$.subscribe(id => {
      console.log(id)
      const el = document.getElementById(id);
      
      if (el) {
        const yOffset = -100; // 👈 adjust this value (e.g. header height)
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }else{
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  ngOnDestroy() {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
