import { Component, EventEmitter, Input, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/Iproduct';
import { Output } from '@angular/core';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit{

  ngOnInit(): void {
   
  }
ngOnChanges(changes:SimpleChanges):void{
  if(!!changes['editObj'].currentValue){
    this.productForm.form.patchValue(this.editObj)
    this.isInEditMode=true
  
  }
}



  isInEditMode:boolean= false

  @ViewChild('productForm') productForm!: NgForm

  @Output()emitNewObj:EventEmitter<Iproduct>= new EventEmitter<Iproduct>();
  @Output()emitUpdatedObj: EventEmitter<Iproduct>= new EventEmitter<Iproduct>();

  @Input()editObj!:Iproduct


onAddProduct(){
  if(this.productForm.form.valid){
    let New_Obj:Iproduct={
      ...this.productForm.form.value,
      productId: Date.now().toString()
    }
    this.emitNewObj.emit(New_Obj)
  }


}
OnUpdateProduct(){
  if(this.productForm.form.valid){
    let Updated_Obj:Iproduct={
      ...this.productForm.form.value,
      productId: this.editObj.productId
    }
    this.emitUpdatedObj.emit(Updated_Obj)
  }

}
}
