import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, tap, map } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { RegisterRequest, LoginRequest, User } from '../../interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = 'http://localhost:3000/users';

  private userSubject = new BehaviorSubject<User | null>(null);
  public user$ = this.userSubject.asObservable();
  private redirectUrl: string | null = null;

  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  }



  register(data: RegisterRequest): Observable<User> {
    return this.http.post<User>(this.apiUrl, data)
  }

  
  login(data: LoginRequest): Observable<User | null> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      map(users => {
        const found = users.find(
          u => u.email === data.email && u.password === data.password
        );

        return found || null;
      }),
      tap(user => {
        this.userSubject.next(user);
        if (user) {
          localStorage.setItem('user', JSON.stringify(user));
        }
      })
    );
  }

  logout(): void {
    this.userSubject.next(null);
    localStorage.removeItem('user');
  }

  
  private loadUserFromStorage(): void {
    const stored = localStorage.getItem('user');
    if (stored) {
      this.userSubject.next(JSON.parse(stored));
    }
  }

  setRedirectUrl(url: string): void {
  this.redirectUrl = url;
}

getRedirectUrl(): string | null {
  return this.redirectUrl;
}

clearRedirectUrl(): void {
  this.redirectUrl = null;
}

  get currentUser(): User | null {
    return this.userSubject.value;
  }

  get isLoggedIn(): boolean {
    return !!this.userSubject.value;
  }
}
