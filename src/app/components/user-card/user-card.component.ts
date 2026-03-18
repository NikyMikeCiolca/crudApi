import { Component, inject, input, output } from '@angular/core';
import { IUser } from '../../interfaces/iuser.interface';
import { RouterLink } from "@angular/router";
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-user-card',
  imports: [RouterLink],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css',
})
export class UserCardComponent {
  user = input<IUser>();
  userDeleted = output<string>();

  private usersService = inject(UsersService);

  async onDelete() {
    const confirmed = confirm(`¿Seguro que quieres eliminar a ${this.user()?.first_name} ${this.user()?.last_name}?`);

    if(!confirmed) return;

    try {
      await this.usersService.delete(this.user()!._id);
      this.userDeleted.emit(this.user()!._id);
    } catch(error) {
      console.error('Error al eliminar usuario', error);
      alert('Error al eliminar usuario');
    }

  }
}
