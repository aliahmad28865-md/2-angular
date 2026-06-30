import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  restaurantName = 'Ahmad Restaurant';

  menu = [
    {
      name: 'Classic Burger',
      price: '$8.99',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600'
    },
    {
      name: 'Italian Pizza',
      price: '$12.99',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600'
    },
    {
      name: 'Creamy Pasta',
      price: '$10.99',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600'
    }
  ];

  heroImage =
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600';

}
