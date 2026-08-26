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
exports.UpdateTransactionUseCase = void 0;
const common_1 = require("@nestjs/common");
let UpdateTransactionUseCase = class UpdateTransactionUseCase {
    transactionRepository;
    categoryRepository;
    constructor(transactionRepository, categoryRepository) {
        this.transactionRepository = transactionRepository;
        this.categoryRepository = categoryRepository;
    }
    async execute(id, userId, dto) {
        const transaction = await this.transactionRepository.findById(id);
        if (!transaction) {
            throw new common_1.NotFoundException('Transação não encontrada');
        }
        if (transaction.userId !== userId) {
            throw new common_1.ForbiddenException('Você não tem permissão para alterar esta transação');
        }
        if (dto.value <= 0) {
            throw new common_1.BadRequestException('O valor da transação deve ser maior que zero');
        }
        const category = await this.categoryRepository.findById(dto.categoryId);
        if (!category) {
            throw new common_1.NotFoundException('Categoria não encontrada');
        }
        if (category.userId !== userId) {
            throw new common_1.ForbiddenException('Categoria indisponível');
        }
        const date = new Date(dto.date);
        if (isNaN(date.getTime())) {
            throw new common_1.BadRequestException('Data inválida. Use o formato YYYY-MM-DD');
        }
        return this.transactionRepository.update(id, {
            value: dto.value,
            categoryId: dto.categoryId,
            date: date,
        });
    }
};
exports.UpdateTransactionUseCase = UpdateTransactionUseCase;
exports.UpdateTransactionUseCase = UpdateTransactionUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ITransactionRepository')),
    __param(1, (0, common_1.Inject)('ICategoryRepository')),
    __metadata("design:paramtypes", [Object, Object])
], UpdateTransactionUseCase);
//# sourceMappingURL=update-trasaction.use-case.js.map