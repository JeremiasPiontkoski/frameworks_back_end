export class Category {
  constructor(
    public readonly id: number,
    public readonly userId: number,
    public name: string,
    public createdAt: Date,
    public updatedAt: Date,
  ) {}
}