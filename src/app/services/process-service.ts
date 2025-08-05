import { HttpClient } from '@angular/common/http';
import { ApplicationInitStatus, Injectable } from '@angular/core';
import { Component , OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProcessService {
  private baseUrl = "https://localhost:44350/api/Process"

  constructor(private http: HttpClient) {}

  getAllProcesses(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}`);
  }
  
  addProcess(data : any): Observable<any> {
    return this.http.post(`${this.baseUrl}` , data , {
      headers: {"Content-type" : "application/json"}
    });
  }

  updateProcess(id : number , data:any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}` , data);
  }

  deleteProcess(id:number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }



}
