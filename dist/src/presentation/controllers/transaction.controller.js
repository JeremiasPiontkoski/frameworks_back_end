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
exports.TransactionController = void 0;
const common_1 = require("@nestjs/common");
const create_transaction_use_case_1 = require("../../application/use-cases/create-transaction.use-case");
const create_transaction_dto_1 = require("../../application/dtos/create-transaction.dto");
const auth_guard_1 = require("../../infrastructure/auth/auth.guard");
const update_transaction_dto_1 = require("../../application/dtos/update-transaction.dto");
const update_trasaction_use_case_1 = require("../../application/use-cases/update-trasaction.use-case");
const delete_transaction_use_case_1 = require("../../application/use-cases/delete-transaction.use-case");
const get_transaction_by_id_use_case_1 = require("../../application/use-cases/get-transaction-by-id.use-case");
const get_all_transactions_use_case_1 = require("../../application/use-cases/get-all-transactions.use-case");
let TransactionController = class TransactionController {
    createTransactionUseCase;
    updateTransactionUseCase;
    deleteTransactionUseCase;
    getTransactionByIdUseCase;
    getAllTransactionsUseCase;
    constructor(createTransactionUseCase, updateTransactionUseCase, deleteTransactionUseCase, getTransactionByIdUseCase, getAllTransactionsUseCase) {
        this.createTransactionUseCase = createTransactionUseCase;
        this.updateTransactionUseCase = updateTransactionUseCase;
        this.deleteTransactionUseCase = deleteTransactionUseCase;
        this.getTransactionByIdUseCase = getTransactionByIdUseCase;
        this.getAllTransactionsUseCase = getAllTransactionsUseCase;
    }
    async create(createTransactionDto, req) {
        const userId = req.user.id;
        return this.createTransactionUseCase.execute(userId, createTransactionDto);
    }
    async update(id, updateTransactionDto, req) {
        const userId = req.user.id;
        return this.updateTransactionUseCase.execute(id, userId, updateTransactionDto);
    }
    async delete(id, req) {
        const userId = req.user.id;
        await this.deleteTransactionUseCase.execute(id, userId);
    }
    async findAll(req) {
        const userId = req.user.id;
        return this.getAllTransactionsUseCase.execute(userId);
    }
    async getById(id, req) {
        const userId = req.user.id;
        return this.getTransactionByIdUseCase.execute(id, userId);
    }
};
exports.TransactionController = TransactionController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_transaction_dto_1.CreateTransactionDto, Object]),
    __metadata("design:returntype", Promise)
], TransactionController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_transaction_dto_1.UpdateTransactionDto, Object]),
    __metadata("design:returntype", Promise)
], TransactionController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], TransactionController.prototype, "delete", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TransactionController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], TransactionController.prototype, "getById", null);
exports.TransactionController = TransactionController = __decorate([
    (0, common_1.Controller)('transactions'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    __metadata("design:paramtypes", [create_transaction_use_case_1.CreateTransactionUseCase,
        update_trasaction_use_case_1.UpdateTransactionUseCase,
        delete_transaction_use_case_1.DeleteTransactionUseCase,
        get_transaction_by_id_use_case_1.GetTransactionByIdUseCase,
        get_all_transactions_use_case_1.GetAllTransactionsUseCase])
], TransactionController);
//# sourceMappingURL=transaction.controller.js.map