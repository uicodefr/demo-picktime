import { randomBytes } from 'node:crypto';

class KeyGenerationUtil {
    // 64 characters valid in url part
    readonly RANDOM_CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-~_';

    private getRandomChar(randomByte: number): string {
        return this.RANDOM_CHARACTERS[randomByte % this.RANDOM_CHARACTERS.length];
    }

    generateKey(length: number): string {
        const bytes = randomBytes(length);
        let result = '';
        for (let i = 0; i < length; i++) {
            result += this.getRandomChar(bytes[i]);
        }
        return result;
    }
}

export const keyGenerationUtil = new KeyGenerationUtil();
