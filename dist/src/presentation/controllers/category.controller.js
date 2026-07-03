"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryController = void 0;
const common_1 = require("@nestjs/common");
const create_category_use_case_1 = require("../../application/use-cases/create-category.use-case");
const create_category_dto_1 = require("../../application/dtos/create-category.dto");
const auth_guard_1 = require("../../infrastructure/auth/auth.guard");
const update_category_dto_1 = require("../../application/dtos/update-category.dto");
const update_category_use_case_1 = require("../../application/use-cases/update-category.use-case");
const delete_category_use_case_1 = require("../../application/use-cases/delete-category.use-case");
const get_category_by_id_use_case_1 = require("../../application/use-cases/get-category.by-id.use-case");
const list_categories_use_case_1 = require("../../application/use-cases/list-categories.use-case");
let CategoryController = class CategoryController {
    createCategoryUseCase;
    updateCategoryUseCase;
    deleteCategoryUseCase;
    getCategoryByIdUseCase;
    listCategoriesUseCase;
    constructor(createCategoryUseCase, updateCategoryUseCase, deleteCategoryUseCase, getCategoryByIdUseCase, listCategoriesUseCase) {
        this.createCategoryUseCase = createCategoryUseCase;
        this.updateCategoryUseCase = updateCategoryUseCase;
        this.deleteCategoryUseCase = deleteCategoryUseCase;
        this.getCategoryByIdUseCase = getCategoryByIdUseCase;
        this.listCategoriesUseCase = listCategoriesUseCase;
    }
    async create(createCategoryDto, req) {
        const userId = req.user.id;
        return this.createCategoryUseCase.execute(userId, createCategoryDto);
    }
    async update(id, updateCategoryDto, req) {
        const userId = req.user.id;
        return this.updateCategoryUseCase.execute(id, userId, updateCategoryDto);
    }
    async delete(id, req) {
        const userId = req.user.id;
        await this.deleteCategoryUseCase.execute(id, userId);
    }
    async findAll(req) {
        const userId = req.user.id;
        return this.listCategoriesUseCase.execute(userId);
    }
    async getById(id, req) {
        const userId = req.user.id;
        return this.getCategoryByIdUseCase.execute(id, userId);
    }
};
exports.CategoryController = CategoryController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_category_dto_1.CreateCategoryDto, Object]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_category_dto_1.UpdateCategoryDto, Object]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "delete", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], CategoryController.prototype, "getById", null);
exports.CategoryController = CategoryController = __decorate([
    (0, common_1.Controller)('categories'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    __metadata("design:paramtypes", [create_category_use_case_1.CreateCategoryUseCase,
        update_category_use_case_1.UpdateCategoryUseCase,
        delete_category_use_case_1.DeleteCategoryUseCase,
        get_category_by_id_use_case_1.GetCategoryByIdUseCase,
        list_categories_use_case_1.ListCategoriesUseCase])
], CategoryController);
//# sourceMappingURL=category.controller.js.map