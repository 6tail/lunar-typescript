import {Lunar, Solar} from '../lib';
import * as assert from 'assert';

describe('NineStar', () => {

    it('test1', () => {
        const solar = Solar.fromYmd(1985, 2, 19);
        const lunar = solar.getLunar();
        assert.strictEqual(lunar.getYearNineStar().getNumber(), '六');
    });

    it('test2', () => {
        const lunar = Lunar.fromYmd(2022, 1, 1);
        assert.strictEqual(lunar.getYearNineStar().toString(), '六白金开阳');
    });

    it('test3', () => {
        const lunar = Lunar.fromYmd(2033, 1, 1);
        assert.strictEqual(lunar.getYearNineStar().toString(), '四绿木天权');
    });

    it('冬至后时辰九星顺行', () => {
        assert.strictEqual(Solar.fromYmdHms(2024, 12, 20, 0, 0, 0).getLunar().getTime().getNineStar().toString(), '九紫火隐元');
        assert.strictEqual(Solar.fromYmdHms(2024, 12, 21, 0, 0, 0).getLunar().getTime().getNineStar().toString(), '四绿木天权');
        assert.strictEqual(Solar.fromYmdHms(2024, 12, 23, 0, 0, 0).getLunar().getTime().getNineStar().toString(), '一白水天枢');
        assert.strictEqual(Solar.fromYmdHms(2024, 12, 23, 2, 0, 0).getLunar().getTime().getNineStar().toString(), '二黑土天璇');
        assert.strictEqual(Solar.fromYmdHms(2025, 1, 1, 0, 0, 0).getLunar().getTime().getNineStar().toString(), '一白水天枢');
    });

});
