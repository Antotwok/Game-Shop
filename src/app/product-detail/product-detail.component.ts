import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api.service'; // ✅ Ensure path is correct
import { FormsModule } from '@angular/forms';
import { CartService } from '../cart.service';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule,FormsModule,ToastrModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']  // ✅ Corrected from styleUrl
})
export class ProductDetailComponent implements OnInit {
  product: any = null;
  qty:number=1;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private cartService: CartService,
    private toastr: ToastrService
  ) {}

 ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    const id = params.get('id');
    console.log('🔍 Route ID:', id); // Add this line
    if (id) {
      this.apiService.getSingleProduct(id).subscribe({
        next: (res: any) => {
          this.product = res.product;
        },
        error: (err) => {
          console.error('Product fetch error:', err);
        }
      });
    } else {
      console.error('❌ No ID found in route params');
    }
  });
}

addToCart(){
  const newCartItem = {
    product: this.product,
    qty: this.qty
  }
  this.cartService.addItem(newCartItem)
  this.toastr.success('Cart Item is Added','GameStore',{positionClass: 'toast-top-center'})
}

increaseQty(){
  if(this.qty ==this.product.stock)
    return;
  this.qty = this.qty +1;
  }

decreaseQty(){
  if(this.qty==1)
    return;
  this.qty = this.qty -1;
}
}
