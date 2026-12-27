import {LunarYear} from '../lib';
import * as assert from 'assert';

describe('LunarYear', () => {

    it('test1', () => {
        const year = LunarYear.fromYear(2017);
        assert.strictEqual(year.getZhiShui(), '二龙治水');
        assert.strictEqual(year.getFenBing(), '二人分饼');
    });

    it('test2', () => {
        const year = LunarYear.fromYear(2018);
        assert.strictEqual(year.getZhiShui(), '二龙治水');
        assert.strictEqual(year.getFenBing(), '八人分饼');
    });

    it('test3', () => {
        const year = LunarYear.fromYear(5);
        assert.strictEqual(year.getZhiShui(), '三龙治水');
        assert.strictEqual(year.getFenBing(), '一人分饼');
    });

    it('test4', () => {
        const year = LunarYear.fromYear(2021);
        assert.strictEqual(year.getGengTian(), '十一牛耕田');
    });

    it('test5', () => {
        const year = LunarYear.fromYear(2021);
        assert.strictEqual(year.getDayCount(), 354);
    });

    it('test6', () => {
        const year = LunarYear.fromYear(2023);
        assert.strictEqual(year.getDayCount(), 384);
    });

    it('test7', () => {
        const year = LunarYear.fromYear(1517);
        assert.strictEqual(year.getDayCount(), 384);
    });

    it('九星', () => {
        assert.strictEqual(LunarYear.fromYear(1985).getNineStar().toString(), '六白金开阳');
        assert.strictEqual(LunarYear.fromYear(2022).getNineStar().toString(), '五黄土玉衡');
        assert.strictEqual(LunarYear.fromYear(2024).getNineStar().toString(), '三碧木天玑');
        assert.strictEqual(LunarYear.fromYear(2033).getNineStar().toString(), '三碧木天玑');
    });

});
