import { Component, Input, OnInit } from '@angular/core';
import { Post } from 'src/app/shared/interfaces/all_interfaces';

@Component({
  selector: 'app-post-cards',
  templateUrl: './post-cards.component.html',
  styleUrls: ['./post-cards.component.scss']
})
export class PostCardsComponent implements OnInit {

  constructor() { }

  @Input() post!:Post
  
  ngOnInit(): void {
  }

}
