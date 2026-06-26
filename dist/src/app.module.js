"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_module_1 = require("./infrastructure/database/prisma/prisma.module");
const user_controller_1 = require("./presentation/controllers/user.controller");
const create_user_use_case_1 = require("./application/use-cases/create-user.use-case");
const login_use_case_1 = require("./application/use-cases/login.use-case");
const jwt_1 = require("@nestjs/jwt");
const auth_controller_1 = require("./presentation/controllers/auth.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            prisma_module_1.PrismaModule,
            jwt_1.JwtModule.register({
                global: true,
                secret: process.env.JWT_KEY,
                signOptions: { expiresIn: '1m' }
            })
        ],
        controllers: [user_controller_1.UserController, auth_controller_1.AuthController],
        providers: [create_user_use_case_1.CreateUserUseCase, login_use_case_1.LoginUseCase],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map