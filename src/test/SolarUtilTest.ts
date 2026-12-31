import {SolarUtil} from '../lib';
import * as assert from 'assert';

describe('SolarUtil', () => {
    it('isLeapYear()', () => {
        assert.strictEqual(SolarUtil.isLeapYear(2020), true);
        assert.strictEqual(SolarUtil.isLeapYear(2021), false);
    });
    it('getDaysOfMonth()', () => {
        assert.strictEqual(SolarUtil.getDaysOfMonth(2020, 1), 31);
        assert.strictEqual(SolarUtil.getDaysOfMonth(2021, 2), 28);
    });
    it('1582年10月4日与15日相邻，中间的日期无效', () => {
        assert.strictEqual(SolarUtil.getDaysBetween(1582, 10, 4, 1582, 10, 15), 1);
        for (let day = 5; day < 15; day++) {
            assert.throws(() => SolarUtil.getDaysInYear(1582, 10, day), /wrong solar year/);
        }
    });
});
