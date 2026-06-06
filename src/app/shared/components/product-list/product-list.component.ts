import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Iproduct } from '../../models/Iproduct';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {

  constructor(private _matDialog: MatDialog){}

  @Input()getAllProducts!:Iproduct[]

  @Output()emitEditedObj:EventEmitter<Iproduct>= new EventEmitter<Iproduct>();

  @Output()emitRemoveObj:EventEmitter<string> = new EventEmitter<string>();

onEditProduct(editObj:Iproduct){
  this.emitEditedObj.emit(editObj)


}
onRemoveProduct(removeId:string){
  let config= new MatDialogConfig()
  config.width='400px'
  config.disableClose=true
  config.data=`Are You sure you want to Remove The Product with id${removeId}...?`

  let _matRef=this._matDialog.open(GetConfirmComponent, config);
  _matRef.afterClosed().subscribe(GetConfirm=>{
    if(GetConfirm){
      this.emitRemoveObj.emit(removeId)
    }
  })

  }

}

