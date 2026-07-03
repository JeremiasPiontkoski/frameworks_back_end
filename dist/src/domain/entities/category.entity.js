"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Category = void 0;
class Category {
    id;
    userId;
    name;
    createdAt;
    updatedAt;
    constructor(id, userId, name, createdAt, updatedAt) {
        this.id = id;
        this.userId = userId;
        this.name = name;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}
exports.Category = Category;
//# sourceMappingURL=category.entity.js.map