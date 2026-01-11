import { Component, Input, OnInit } from '@angular/core';
import { Mobile } from 'src/app/shared/interfaces/all_interfaces';


@Component({
  selector: 'app-mobile-cards',
  templateUrl: './mobile-cards.component.html',
  styleUrls: ['./mobile-cards.component.scss']
})
export class MobileCardsComponent implements OnInit {

  @Input() mobile!:Mobile
  constructor() { }

  ngOnInit(): void {
  }

}
