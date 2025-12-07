import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, RouterOutlet } from '@angular/router';
import { ApiService } from './api.service';
import { CartService } from './cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  searchText: string = '';
  title = 'frontend';
  cartCount = 0;

  constructor(
    private apiService: ApiService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.cartService.currentItems.subscribe((data) => {
      this.cartCount = data.length;
      console.log('Cart Count Updated:', this.cartCount); // ✅ fixed
    });

  }

  search() {
    this.apiService.searchProducts(this.searchText);
  }

  clearSearch() {
    this.apiService.clearSearch(this.searchText);
    if (!this.searchText.trim()) {
      this.search();
    }
  }

  searchEnter() {
    this.search();
  }
}
