import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService
  ) { }

  loginForm!: FormGroup;
  errorMessage = '';

  ngOnInit() {
    this.initLoginForm();

    if (this.authService.isLoggedIn) {
      const redirectUrl = this.authService.getRedirectUrl() || '/';
      this.authService.clearRedirectUrl();
      void this.router.navigate([redirectUrl]);
    }
  }

  private initLoginForm() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    this.errorMessage = '';

    const { email, password } = this.loginForm.value;

    this.authService.login({ email, password }).subscribe(user => {
      if (!user) {
        this.errorMessage = 'Credenciais inválidas!';
        return;
      }

      const redirectUrl = this.authService.getRedirectUrl() || '/';
      this.authService.clearRedirectUrl();
      void this.router.navigate([redirectUrl]);
    });
  }

  get emailControl() {
    return this.loginForm.get('email');
  }

  get passwordControl() {
    return this.loginForm.get('password');
  }

  goToRegister() {
    return this.router.navigate(['/register']);
  }
}
