import { Injectable } from '@angular/core';
import { BehaviorSubject , Observable , map } from 'rxjs';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject : BehaviorSubject<any>; //Hata verirse , tsconfig.json'a compilerOptions kısımına "strictPropertyInitialization": false, ekle.
  public currentUser : Observable<any>;
  private baseUrl = "https://localhost:44350/api/Users";

  constructor(private http: HttpClient , private router : Router) {
    this.currentUserSubject = new BehaviorSubject<any>(
      JSON.parse(localStorage.getItem("currentUser") ||  "{}") 

    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue() {
    return this.currentUserSubject.value;
  }

  public get isAdmin() : boolean {
    return this.currentUserValue?.role === "Admin";
  }

  login(email: string, password: string) {
    return this.http.post<any>(`${this.baseUrl}/login`, { email, password })
      .pipe(map(response => {
        if (response && response.token) {
          const tokenData = this.parseJwt(response.token);
          console.log("Token Data:", tokenData);

          if (!tokenData) {
            throw new Error("Invalid token format0");
          }
          const user = {
            id : tokenData['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],
            email : tokenData['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'],
            role : tokenData['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'],
            token: response.token
          };

          console.log("Kullanıcı:", user);
          localStorage.setItem("currentUser", JSON.stringify(user)); 
          this.currentUserSubject.next(user);

        }
        return response;
      }));
    
  }

  logout() {
    localStorage.removeItem("currentUser");
    this.currentUserSubject.next(null);
    this.router.navigate(["/login"]);
  }
  
  private parseJwt(token: string) {
    try {
      const base64Url = token.split(".")[1]
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(window.atob(base64)
        .split("")
        .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""));
      
        return JSON.parse(jsonPayload);
    } catch (e) {
      console.error("JWT parse error:", e);
      return null;
    }
  }

  //Request verification
  requestVerification(email:string){
    return this.http.post<any>(`${this.baseUrl}/request-verification` , {email});
  }

  //Register with verification code
  registerWithVerification(userData: any , verificationCode: string) {
    const payload = {
      ...userData,
      verificationCode
    };
    return this.http.post<any>(`${this.baseUrl}/register` , payload);


  }

  // register(data : any) {
  //   return this.http.post<any>(`${this.baseUrl}/register` , data);

  // }

  updatePassword(data : any) {
    return this.http.put<any>(`${this.baseUrl}/updatePassword`, data);
  }

  getAllUsers(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}`);
  }

  addUser(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/register`, data);
  }

  updateUser(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, data);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`);
  }





}