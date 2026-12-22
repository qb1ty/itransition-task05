import "server-only"
import * as bcrypt from "bcrypt"
import { PASSWORD_SALT_ROUNDS } from "../constants/auth.constants"

export class PasswordService {
  public hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, PASSWORD_SALT_ROUNDS)
  }

  public verify(plain: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plain, hashed)
  }
}

export const passwordService = new PasswordService()
