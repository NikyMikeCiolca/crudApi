import { Component, inject, signal } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { IUser } from '../../interfaces/iuser.interface';
import { UserCardComponent } from '../user-card/user-card.component';

@Component({
  selector: 'app-user-list',
  imports: [UserCardComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  private usersService = inject(UsersService);
  users = signal<IUser[]>([]);

  async ngOnInit() {
    try {
      const response = await this.usersService.getAll();
      this.users.set(response);
    } catch (error) {
      console.error('Error cargando usuarios', error);
    }
  }

  onUserDeleted(id: string) {
    this.users.update(users => users.filter(u => u._id !== id));
  }
}
