import { Injectable } from '@nestjs/common';

export type Role = 'INTERN' | 'ENGINEER' | 'ADMIN';

export interface User {
  id: number;
  name: string;
  age: number;
  role: Role;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, name: 'John', age: 21, role: 'ADMIN' },
    { id: 2, name: 'John', age: 42, role: 'INTERN' },
    { id: 3, name: 'John', age: 31, role: 'ENGINEER' },
    { id: 4, name: 'John', age: 26, role: 'ADMIN' },
    { id: 5, name: 'John', age: 23, role: 'INTERN' },
  ];

  findAll(role?: Role): User[] {
    if (role) {
      return this.users.filter((user) => user.role === role);
    }
    return this.users;
  }

  findOne(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  create(user: Omit<User, 'id'>): User | undefined {
    const maxId =
      this.users.length > 0 ? Math.max(...this.users.map((u) => u.id)) : 0;

    const newUser: User = {
      id: maxId + 1,
      ...user,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updatedUser: Partial<Omit<User, 'id'>>): User | undefined {
    const user = this.findOne(id);
    if (!user) return undefined;

    Object.assign(user, updatedUser);
    return user;
  }

  delete(id: number) {
    const deletedUser = this.findOne(id);

    this.users = this.users.filter((user) => user.id !== id);
    return deletedUser;
  }
}
