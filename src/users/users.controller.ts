import { Controller, Get, Post } from '@nestjs/common';

let users = [
    {id: 1, name: 'plamedi pindi', email: 'plamedipindi@gmail.com'},
    {id: 2, name: 'sandro gomes', email: 'sandrogomes@gmail.com'},
    {id: 3, name: 'eliane mateus', email: 'elianemateus@gmail.com'},
]
@Controller('users')
export class UsersController {
    @Get()
    findAll() {
        return users
    };

    @Get(':id')
    findOne() {
        const user = users.filter(item => item.id === 2)[0]
        return user
    };

    @Post()
    create(): string {
        return 'This action add a new user';
    }
}
