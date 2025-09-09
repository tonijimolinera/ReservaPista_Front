import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { response } from 'express';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrls: ['./home.css']   // 👈 cambio aquí
})
export class HomeComponent {

  constructor(private http: HttpClient) {}

  llamadaGetAllUser() {
    this.http.get('http://localhost:8080/usuario/getAll')
      .subscribe({
        next: (data) => {
          console.log("Usuarios recibidos ===>", data);
        },
        error: (err) => {
          console.error("Error en la petición ===>", err);
        }
      });
  }
}
