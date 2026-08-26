export class Transaction {
  constructor(
    public readonly id: number,
    public userId: number,
    public categoryId: number,
    public value: number,
    public date: Date,
    public createdAt: Date,
    public updatedAt: Date
  ) {}
}