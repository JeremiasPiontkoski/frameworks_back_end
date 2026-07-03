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
exports.UpdateCategoryUseCase = void 0;
const common_1 = require("@nestjs/common");
let UpdateCategoryUseCase = class UpdateCategoryUseCase {
    categoryRepository;
    constructor(categoryRepository) {
        this.categoryRepository = categoryRepository;
    }
    async execute(id, userId, dto) {
        const category = await this.categoryRepository.findById(id);
        if (!category) {
            throw new common_1.NotFoundException('Categoria não encontrada');
        }
        if (category.userId !== userId) {
            throw new common_1.ForbiddenException('Você não tem permissão para alterar esta categoria');
        }
        return this.categoryRepository.update(id, dto.name);
    }
};
exports.UpdateCategoryUseCase = UpdateCategoryUseCase;
exports.UpdateCategoryUseCase = UpdateCategoryUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ICategoryRepository')),
    __metadata("design:paramtypes", [Object])
], UpdateCategoryUseCase);
//# sourceMappingURL=update-category.use-case.js.map