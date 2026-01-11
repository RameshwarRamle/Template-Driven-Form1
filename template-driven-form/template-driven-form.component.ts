import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-driven-form',
  templateUrl: './template-driven-form.component.html',
  styleUrls: ['./template-driven-form.component.scss']
})
export class TemplateDrivenFormComponent implements OnInit {

  @ViewChild ('Signupform') Signupform!:NgForm
  constructor() { }

  ngOnInit(): void {
  }

 onSubmit(){
  if(this.Signupform.valid){
    console.log(this.Signupform.value)
    this.Signupform.reset()
  }
 }

}
