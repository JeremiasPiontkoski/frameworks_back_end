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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaTransactionRepository = void 0;
const common_1 = require("@nestjs/common");
const transaction_entity_1 = require("../../../../domain/entities/transaction.entity");
const prisma_service_1 = require("../prisma.service");
let PrismaTransactionRepository = class PrismaTransactionRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        const created = await this.prisma.transaction.create({
            data: {
                userId: data.userId,
                categoryId: data.categoryId,
                value: data.value,
                transactionDate: data.date,
            },
        });
        return new transaction_entity_1.Transaction(created.id, created.userId, created.categoryId, Number(created.value), created.transactionDate, created.createdAt, created.updatedAt);
    }
    async findById(id) {
        const transaction = await this.prisma.transaction.findUnique({
            where: { id },
        });
        if (!transaction)
            return null;
        return new transaction_entity_1.Transaction(transaction.id, transaction.userId, transaction.categoryId, Number(transaction.value), transaction.transactionDate, transaction.createdAt, transaction.updatedAt);
    }
    async update(id, data) {
        const transaction = await this.prisma.transaction.update({
            where: { id },
            data: {
                userId: data.userId,
                categoryId: data.categoryId,
                value: data.value,
                transactionDate: data.date,
            },
        });
        return new transaction_entity_1.Transaction(transaction.id, transaction.userId, transaction.categoryId, Number(transaction.value), transaction.transactionDate, transaction.createdAt, transaction.updatedAt);
    }
    async delete(id) {
        await this.prisma.transaction.delete({
            where: { id },
        });
    }
    async findAllByUserId(userId) {
        const transactions = await this.prisma.transaction.findMany({
            where: {
                userId: userId,
            },
            orderBy: {
                transactionDate: 'asc',
            },
        });
        return transactions.map((transaction) => new transaction_entity_1.Transaction(transaction.id, transaction.userId, transaction.categoryId, Number(transaction.value), transaction.transactionDate, transaction.createdAt, transaction.updatedAt));
    }
};
exports.PrismaTransactionRepository = PrismaTransactionRepository;
exports.PrismaTransactionRepository = PrismaTransactionRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaTransactionRepository);
//# sourceMappingURL=prisma-transaction.repository.js.map