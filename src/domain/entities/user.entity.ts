
export class User {
  private password: string

  constructor(
    public readonly id: number,
    public name: string,
    public email: string,
    public createdAt: Date,
    public updatedAt: Date,
  ) {}

  public getPassword(): string | undefined {
    return this.password;
  }

  public setPassword(password: string): void {
    this.password = password
  }
}