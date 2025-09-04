import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, HostListener, inject, Renderer2, TemplateRef } from '@angular/core';
import { NgbAccordionModule, NgbCollapseModule, NgbDropdownMenu, NgbDropdownModule, NgbModule, NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { MENUITEMS } from '../../nav-items/menu-data';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ScrollTo } from '../../../../../services/scrollTo/scroll-to';

interface DigitalAgencyMenuItems {
  label: string
  link?: string
}

// interface SubMenu {
//   label: string
//   link?: string
// }
@Component({
  selector: 'app-digital-agency-header',
  standalone: true,
  imports: [CommonModule, RouterModule, NgbModule],
  templateUrl: './digital-agency-header.component.html',
  styleUrl: './digital-agency-header.component.scss'
})
export class DigitalAgencyHeaderComponent {
  private offcanvasService = inject(NgbOffcanvas);
  digitalMenusItems: DigitalAgencyMenuItems[] = [
    {
      label: 'Home',
      link: '#'
    },
    {
      label: 'Services',
      link: 'service'
    },
    {
      label: 'About',
      link: 'about'
    },
    { 
      label: 'Portfolio',
       link: 'portfolio' 
    },
    {
      label: 'Testimonial',
      link: 'testimonial'
    },
  ]

  constructor(private renderer: Renderer2, private el: ElementRef, private scrollService: ScrollTo) { }

  ngOnInit() { }
  ngOnDestroy() {
    this.offcanvasService.dismiss()
  }

  openEnd(content: TemplateRef<any>) {
    this.offcanvasService.open(content, { position: 'end',panelClass:'sidebar-nav' });
  }

  onclickMenuItem(item:DigitalAgencyMenuItems){
    if(item && item.link){
      this.scrollService.triggerScroll(item.link);
    }
    this.offcanvasService.dismiss("menu item clicked")
  }
  // toggleCollapse(menu: DigitalAgencyMenuItems): void {
  //   if (!menu.subMenus?.length) {
  //     return
  //   }

  //   this.digitalMenusItems.forEach(item => {
  //     if (item !== menu) {
  //       item.isCollapsed = true;
  //     }
  //   });

  //   menu.isCollapsed = !menu.isCollapsed;
  // }
}

