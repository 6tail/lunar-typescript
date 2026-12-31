import {I18n, Lunar, Solar} from '../lib';
import * as assert from 'assert';

describe('i18n', () => {
    it('test1', () => {
        const lunar = Lunar.fromYmd(2023, 1, 1);
        assert.strictEqual(lunar.getYearShengXiao(), '兔');

        I18n.setLanguage('en');
        assert.strictEqual(lunar.getYearShengXiao(), 'Rabbit');

        I18n.setLanguage('chs');
    });

    it('test2', () => {
        const lunar = Lunar.fromDate(new Date());
        console.log(lunar.toFullString());

        I18n.setLanguage('en');
        console.log(lunar.toFullString());

        I18n.setLanguage('chs');
    });

    it('test3', () => {
        const lunar = Lunar.fromYmd(2023, 3, 7);
        I18n.setLanguage('en');
        assert.strictEqual(lunar.getDayNineStar().toString(), '3BlueWood天玑');
        I18n.setLanguage('chs');
    });

    it('test5', () => {
        I18n.setLanguage('en');
        assert.strictEqual(I18n.getMessage('ny.jianXia'), 'Valley');
        assert.strictEqual(I18n.getMessage('ds.diWang'), 'Emperor');
        assert.strictEqual(I18n.getMessage('ss.zhengGuan'), 'Direct Officer');

        I18n.setLanguage('chs');
    });

    it('test4', () => {
        const lunar = Lunar.fromDate(new Date());

        I18n.setLanguage('en');
        console.log(lunar.toFullString());

        I18n.setLanguage('chs');
        console.log(lunar.toFullString());
    });

    it('神煞', () => {
        assert.deepStrictEqual(Solar.fromYmd(2061, 12, 13).getLunar().getDayXiongSha().filter((s) => s.includes('.')), []);
        for (const [key, name] of [['sn.sanSang', '三丧'], ['sn.guiKu', '鬼哭'], ['sn.daTui', '大退'], ['sn.siLi', '四离']]) {
            assert.strictEqual(I18n.getMessage(key), name);
        }
    });

    it('纳音英文', () => {
        I18n.setLanguage('en');
        const eightChar = Solar.fromYmdHms(1990, 7, 15, 10, 0, 0).getLunar().getEightChar();
        const names = [eightChar.getYearNaYin(), eightChar.getMonthNaYin(), eightChar.getDayNaYin(), eightChar.getTimeNaYin()];
        const all = new Set<string>();
        for (let i = 0; i < 60; i++) {
            all.add(Solar.fromYmd(1990, 7, 15).next(i).getLunar().getDayNaYin());
        }
        I18n.setLanguage('chs');

        assert.deepStrictEqual(names, ['Roadside Earth', 'Willow Wood', 'Wax Metal', 'Flows']);
        assert.strictEqual(all.size, 30);
        assert.deepStrictEqual(Array.from(all).filter((s) => !/^[A-Z][a-z]+ [A-Z][a-z]+$/.test(s)), ['Flows']);
    });

});
