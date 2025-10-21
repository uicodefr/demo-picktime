import { arrayUtil } from './array.util';

describe('ArrayUtil', () => {
    it('removeAll', () => {
        const testArray = ['string', 123, 'if', 'test', '123', 'italy'];

        arrayUtil.removeAll(testArray, (e) => typeof e == 'string' && e.includes('i'));
        expect(testArray).toStrictEqual([123, 'test', '123']);
    });

    it('removeAllForElements', () => {
        const testArray = ['string', 123, 'test', '123', 'test', 456];

        arrayUtil.removeAllForElements(testArray, []);
        expect(testArray).toStrictEqual(['string', 123, 'test', '123', 'test', 456]);

        arrayUtil.removeAllForElements(testArray, [123, 'test']);
        expect(testArray).toStrictEqual(['string', '123', 456]);
    });
});
