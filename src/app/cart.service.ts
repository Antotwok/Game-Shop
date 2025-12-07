import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems: any[] = [];

  private itemsSource = new BehaviorSubject<any[]>([]);
  currentItems = this.itemsSource.asObservable();

  addItem(newCartItem: any) {
    this.cartItems = [...this.cartItems, newCartItem];
    this.itemsSource.next(this.cartItems);   // ✅ emit the whole array
  }

  updateItems(items:[]){
    this.cartItems = items;
    this.itemsSource.next(this.cartItems);

  }
}
