import { Component, Input, OnInit } from '@angular/core';
import { Movie } from 'src/app/shared/interfaces/all_interfaces';

@Component({
  selector: 'app-moviescards',
  templateUrl: './moviescards.component.html',
  styleUrls: ['./moviescards.component.scss']
})
export class MoviescardsComponent implements OnInit {

  @Input() movie!:Movie
  constructor() { }

  ngOnInit(): void {
  }

}
