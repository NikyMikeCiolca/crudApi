import { Component, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { IUser } from '../../interfaces/iuser.interface';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-user-detail',
  imports: [RouterLink],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css',
})
export class UserDetailComponent {
  id = input.required<string>();

  private usersService = inject(UsersService);
  private router = inject(Router);

  user = signal<IUser | undefined>(undefined);  
  async ngOnInit() {
    try {
      const data = await this.usersService.getById(this.id());
      this.user.set(data); 
    } catch (error) {
      console.error('Error cargando usuario', error);
      this.router.navigate(['/home']);
    }
  }

  async onDelete() {
    const confirmed = confirm(
      `¿Seguro que quieres eliminar a ${this.user()?.first_name} ${this.user()?.last_name}?`
    );
    if (!confirmed) return;

    try {
      await this.usersService.delete(this.id());
      toast.success('Usuario eliminado correctamente');
      this.router.navigate(['/home']);
    } catch (error) {
      console.error('Error eliminando usuario', error);
      toast.error('Error al eliminar el usuario');
    }
  }
}