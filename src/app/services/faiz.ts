import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { saveAs } from 'file-saver';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Faiz {

  private baseUrl = `https://localhost:44350/api/Information`;

  constructor(private http: HttpClient) {}


  uploadExcel(file: File) {
    const formData = new FormData();
    formData.append("file" , file);
    console.log("Yuklenen dosya: " , file);
    return this.http.post(`${this.baseUrl}/excel` , formData, {
      responseType : "blob"
    });
  }


}
