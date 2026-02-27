import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {

  categories: string[] = ['Tecnología', 'Ropa', 'Hogar'];

  newCategory: string = '';

  newProduct: Product = {
    id: 0,
    name: '',
    price: 0,
    category: '',
    description: ''
  };

  constructor(private productService: ProductService) {}

  addCategory() {
    if (this.newCategory.trim() !== '') {
      this.categories.push(this.newCategory);
      this.newCategory = '';
    }
  }

  addProduct() {
    if (!this.newProduct.name || !this.newProduct.price) return;

    this.productService.addProduct({ ...this.newProduct });

    this.newProduct = {
      id: 0,
      name: '',
      price: 0,
      category: '',
      description: ''
    };
  }
}