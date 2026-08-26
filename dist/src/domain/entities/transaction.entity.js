"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Transaction = void 0;
class Transaction {
    id;
    userId;
    categoryId;
    value;
    date;
    createdAt;
    updatedAt;
    constructor(id, userId, categoryId, value, date, createdAt, updatedAt) {
        this.id = id;
        this.userId = userId;
        this.categoryId = categoryId;
        this.value = value;
        this.date = date;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}
exports.Transaction = Transaction;
//# sourceMappingURL=transaction.entity.js.map