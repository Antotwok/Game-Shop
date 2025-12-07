import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.service';
import {FormsModule} from '@angular/forms';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  products: any = [];

  constructor(private apiservice: ApiService) {}

  ngOnInit(): void {
  this.apiservice.getProducts();

  this.apiservice.currentProducts.subscribe((data: any) => {
    this.products = Array.isArray(data) ? data : data.products;
    console.log("✅ Products loaded:", this.products);
  });
  }
}

