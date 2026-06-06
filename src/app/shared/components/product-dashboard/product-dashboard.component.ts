import { Component } from '@angular/core';
import { Iproduct } from '../../models/Iproduct';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarService } from '../../services/snackBar';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent {

  eiditObjPatch!:Iproduct
  constructor(private _snackBar:SnackBarService){}
prodArr:Array<Iproduct>=
  
    [
  {
    "productId": "M101",
    "productName": "Pizza",
    "price": 299,
    "imageUrl": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
  },
  {
    "productId": "M102",
    "productName": "Burger",
    "price": 199,
    "imageUrl": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
  },
  {
    "productId": "M103",
    "productName": "Pasta",
    "price": 249,
    "imageUrl": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500"
  },
  {
    "productId": "M104",
    "productName": "Sandwich",
    "price": 149,
    "imageUrl": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
  }
]
getNewProduct(newObj:Iproduct){
  this.prodArr.unshift(newObj)
this._snackBar.openSnackBar(`The Product with Id ${newObj.productId} is Added Successfully...!!!`)
}
getEditedProduct(editObj:Iproduct){
  this.eiditObjPatch=editObj

}
getUpdatedObj(updatedObj:Iproduct){
  let GETINDEX=this.prodArr.findIndex((p)=> p.productId===updatedObj.productId)
  this.prodArr[GETINDEX]=updatedObj
  this._snackBar.openSnackBar(`The Product with id ${updatedObj.productId}is Updated Successfully...!!!`)

}
getRemovedProduct(removeId:string){
  let GETINDEX= this.prodArr.findIndex((p)=> p.productId===removeId);
  this.prodArr.splice(GETINDEX,1)
  this._snackBar.openSnackBar(`The Product with Id $ {removeId}is removed Successfully...!!!`)

}
}

