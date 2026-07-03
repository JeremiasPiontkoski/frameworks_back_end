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
exports.PrismaCategoryRepository = void 0;
const common_1 = require("@nestjs/common");
const category_entity_1 = require("../../../../domain/entities/category.entity");
const prisma_service_1 = require("../prisma.service");
let PrismaCategoryRepository = class PrismaCategoryRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, name) {
        const created = await this.prisma.category.create({
            data: {
                userId,
                name,
            },
        });
        return new category_entity_1.Category(created.id, created.userId, created.name, created.createdAt, created.updatedAt);
    }
    async findById(id) {
        const category = await this.prisma.category.findUnique({
            where: { id },
        });
        if (!category)
            return null;
        return new category_entity_1.Category(category.id, category.userId, category.name, category.createdAt, category.updatedAt);
    }
    async update(id, name) {
        const updated = await this.prisma.category.update({
            where: { id },
            data: { name },
        });
        return new category_entity_1.Category(updated.id, updated.userId, updated.name, updated.createdAt, updated.updatedAt);
    }
    async delete(id) {
        await this.prisma.category.delete({
            where: { id },
        });
    }
    async findAllByUserId(userId) {
        const categories = await this.prisma.category.findMany({
            where: {
                userId: userId,
            },
            orderBy: {
                name: 'asc',
            },
        });
        return categories.map((cat) => new category_entity_1.Category(cat.id, cat.userId, cat.name, cat.createdAt, cat.updatedAt));
    }
};
exports.PrismaCategoryRepository = PrismaCategoryRepository;
exports.PrismaCategoryRepository = PrismaCategoryRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PrismaCategoryRepository);
//# sourceMappingURL=prisma-category.repository.js.map