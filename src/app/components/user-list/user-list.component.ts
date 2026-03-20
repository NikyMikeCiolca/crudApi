import { Component, inject, signal } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { IUser } from '../../interfaces/iuser.interface';
import { UserCardComponent } from '../user-card/user-card.component';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-user-list',
  imports: [UserCardComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  private usersService = inject(UsersService);
  users = signal<IUser[]>([]);
  currentPage = signal<number>(1);
  totalPages = signal<number>(1);

  async ngOnInit() {
    await this.loadPage(1);
  }

  async loadPage(page: number) {
    try {
      const response = await this.usersService.getAll(page);
      this.users.set(response.results);
      this.currentPage.set(response.page);
      this.totalPages.set(response.total_pages);
    } catch (error) {
      console.error('Error cargando usuarios', error);
    }
  }

  onUserDeleted(id: string) {
    this.users.update(users => users.filter(u => u._id !== id));
    toast.success('Usuario eliminado correctamente');
  }
}
