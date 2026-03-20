import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IUser } from '../../interfaces/iuser.interface';
import { UsersService } from '../../services/users.service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css',
})
export class UserFormComponent {

  id = input<string>();
  title: string = "Registrar";
  user = signal<IUser | null>(null);

  private usersService = inject(UsersService);
  private router = inject(Router);

  userForm : FormGroup = new FormGroup({
    first_name: new FormControl("", [Validators.required]),
    last_name: new FormControl("", [Validators.required]),
    username: new FormControl("", [Validators.required]),
    email: new FormControl("", [
      Validators.required,
      Validators.pattern('^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$')
    ]),
    image: new FormControl("", [
      Validators.required,
      Validators.pattern('https?://.+\\.(jpg|jpeg|gif|png|webp)(\\?.*)?$')
    ]),
    password: new FormControl("", [Validators.required])
  });

  async ngOnInit() {
    if (this.id()) {
      this.title = "Actualizar";
      
      this.user.set(await this.usersService.getById(this.id()!));

      this.userForm.patchValue({
        first_name: this.user()?.first_name,
        last_name: this.user()?.last_name,
        username: this.user()?.username,
        email: this.user()?.email,
        image: this.user()?.image,
        password: this.user()?.password
      });


    }
  }

  async onSubmit() {
    if (this.userForm.invalid) return;

    if(this.id()) {
      // Actualizar
      try {
        const response = await this.usersService.update(this.id()!, this.userForm.value);
        console.log("respuesta update", response);

        if (response._id) {
          toast.success('Usuario actualizado correctamente');
          this.router.navigate(['/home']);
        }
        
      } catch(error) {
        console.error(error);
      }
    } else {
      // Crear
      try {
        const response = await this.usersService.create(this.userForm.value);
        console.log("respuesta create", response);
        if(response._id) {
          toast.success('Usuario registrado correctamente');
          this.router.navigate(['/home']);
        }
        this.userForm.reset();
      } catch(error) {
        console.error(error);
      }
    }
  }


}
