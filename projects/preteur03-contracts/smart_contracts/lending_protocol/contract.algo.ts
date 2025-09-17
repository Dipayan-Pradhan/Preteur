import { Contract } from '@algorandfoundation/algorand-typescript'

export class LendingProtocol extends Contract {
  hello(name: string): string {
    return `Hello, ${name}`
  }
}
