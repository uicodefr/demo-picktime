import { keyGenerationUtil } from './key-generation.util';

describe('KeyGenerationUtil', () => {
    it('generateKey', () => {
        const randomKey = keyGenerationUtil.generateKey(20);
        expect(randomKey.length).toBe(20);

        for (const char of randomKey) {
            expect(keyGenerationUtil.RANDOM_CHARACTERS).toContain(char);
        }
    });
});
