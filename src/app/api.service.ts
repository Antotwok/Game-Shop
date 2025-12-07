import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment.development';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  getProductById(id: string) {
    throw new Error('Method not implemented.');
  }
  constructor(private http: HttpClient) {}

  productsSource = new BehaviorSubject<any[]>([]);
  currentProducts = this.productsSource.asObservable();
  productsTmp: any[] = [];

  getProducts() {
    this.http.get<any[]>(environment.apiurl + '/api/v1/products').subscribe((data: any[]) => {
        this.productsSource.next(data);
        this.productsTmp = data;
      });
  }

  searchProducts(searchText: string) {
    this.http.get<any[]>(environment.apiurl + '/api/v1/products', {
      params: { keyword: searchText }
    }).subscribe((data: any[]) => {
      this.productsSource.next(data);
    });
  }

  clearSearch(searchText: string) {
  if (!searchText || searchText.trim() === '') {
    this.productsSource.next(this.productsTmp);
  }
}

getSingleProduct(id: string) {
  return this.http.get(`${environment.apiurl}/api/v1/product/${id}`);
}

orderCreate(order:any){
  return this.http.post(environment.apiurl+'/api/v1/order',order)
}

}
