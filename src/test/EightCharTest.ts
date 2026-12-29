import {Solar, Lunar, I18n} from '../lib';
import * as assert from 'assert';

describe('EightChar', () => {
    it('test1', () => {
        const solar = Solar.fromYmdHms(2005, 12, 23, 8, 37, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYear(), '乙酉');
        assert.strictEqual(eightChar.getMonth(), '戊子');
        assert.strictEqual(eightChar.getDay(), '辛巳');
        assert.strictEqual(eightChar.getTime(), '壬辰');
    });

    it('test2', () => {
        const solar = Solar.fromYmdHms(1988, 2, 15, 23, 30, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYear(), '戊辰');
        assert.strictEqual(eightChar.getMonth(), '甲寅');
        assert.strictEqual(eightChar.getDay(), '庚子');
        assert.strictEqual(eightChar.getTime(), '戊子');
    });

    it('test11', () => {
        const lunar = Lunar.fromYmdHms(1987, 12, 28, 23, 30, 0);
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYear(), '戊辰');
        assert.strictEqual(eightChar.getMonth(), '甲寅');
        assert.strictEqual(eightChar.getDay(), '庚子');
        assert.strictEqual(eightChar.getTime(), '戊子');
    });

    it('test2a', () => {
        const solar = Solar.fromYmdHms(1988, 2, 15, 23, 30, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();

        eightChar.setSect(1);

        assert.strictEqual(eightChar.getYear(), '戊辰');
        assert.strictEqual(eightChar.getMonth(), '甲寅');
        assert.strictEqual(eightChar.getDay(), '辛丑');
        assert.strictEqual(eightChar.getTime(), '戊子');
    });

    it('test3', () => {
        const solar = Solar.fromYmdHms(1988, 2, 15, 22, 30, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYear(), '戊辰');
        assert.strictEqual(eightChar.getMonth(), '甲寅');
        assert.strictEqual(eightChar.getDay(), '庚子');
        assert.strictEqual(eightChar.getTime(), '丁亥');
    });

    it('test4', () => {
        const solar = Solar.fromYmdHms(1988, 2, 2, 22, 30, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYear(), '丁卯');
        assert.strictEqual(eightChar.getMonth(), '癸丑');
        assert.strictEqual(eightChar.getDay(), '丁亥');
        assert.strictEqual(eightChar.getTime(), '辛亥');
    });

    it('test5', () => {
        const lunar = Lunar.fromYmdHms(2019,12,12,11,22,0);
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYear(), '己亥');
        assert.strictEqual(eightChar.getMonth(), '丁丑');
        assert.strictEqual(eightChar.getDay(), '戊申');
        assert.strictEqual(eightChar.getTime(), '戊午');
    });

    it('地支藏干', () => {
        const solar = Solar.fromYmdHms(2005, 12, 23, 8, 37, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYearHideGan() + '', '辛');
        assert.strictEqual(eightChar.getMonthHideGan() + '', '癸');
        assert.strictEqual(eightChar.getDayHideGan() + '', '丙,庚,戊');
        assert.strictEqual(eightChar.getTimeHideGan() + '', '戊,乙,癸');
    });

    it('天干十神', () => {
        const solar = Solar.fromYmdHms(2005, 12, 23, 8, 37, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYearShiShenGan(), '偏财');
        assert.strictEqual(eightChar.getMonthShiShenGan(), '正印');
        assert.strictEqual(eightChar.getDayShiShenGan(), '日主');
        assert.strictEqual(eightChar.getTimeShiShenGan(), '伤官');
        I18n.setLanguage('en');
        assert.strictEqual(eightChar.getDayShiShenGan(), 'Self');
        I18n.setLanguage('chs');
    });

    it('地支十神', () => {
        const solar = Solar.fromYmdHms(2005, 12, 23, 8, 37, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYearShiShenZhi() + '', '比肩');
        assert.strictEqual(eightChar.getMonthShiShenZhi() + '', '食神');
        assert.strictEqual(eightChar.getDayShiShenZhi() + '', '正官,劫财,正印');
        assert.strictEqual(eightChar.getTimeShiShenZhi() + '', '正印,偏财,食神');
    });

    it('地势', () => {
        const solar = Solar.fromYmdHms(2005, 12, 23, 8, 37, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYearDiShi(), '临官');
        assert.strictEqual(eightChar.getMonthDiShi(), '长生');
        assert.strictEqual(eightChar.getDayDiShi(), '死');
        assert.strictEqual(eightChar.getTimeDiShi(), '墓');
    });

    it('纳音', () => {
        const solar = Solar.fromYmdHms(2005, 12, 23, 8, 37, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getYearNaYin(), '泉中水');
        assert.strictEqual(eightChar.getMonthNaYin(), '霹雳火');
        assert.strictEqual(eightChar.getDayNaYin(), '白蜡金');
        assert.strictEqual(eightChar.getTimeNaYin(), '长流水');

        I18n.setLanguage('en');
        assert.strictEqual(eightChar.getTimeNaYin(), 'Flows');
        I18n.setLanguage('chs');
    });

    it('胎元', () => {
        let solar = Solar.fromYmdHms(2005, 12, 23, 8, 37, 0);
        let lunar = solar.getLunar();
        let eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getTaiYuan(), '己卯');

        solar = Solar.fromYmdHms(1995, 12, 18, 10, 28, 0);
        lunar = solar.getLunar();
        eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getTaiYuan(), '己卯');
    });

    it('命宫', () => {
        let solar = Solar.fromYmdHms(2005, 12, 23, 8, 37, 0);
        let lunar = solar.getLunar();
        let eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getMingGong(), '己丑');

        solar = Solar.fromYmdHms(1998, 6, 11, 4, 28, 0);
        lunar = solar.getLunar();
        eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getMingGong(), '辛酉');

        solar = Solar.fromYmdHms(1995, 12, 18, 10, 28, 0);
        lunar = solar.getLunar();
        eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getMingGong(), '戊子');
    });

    it('身宫', () => {
        const solar = Solar.fromYmdHms(1995, 12, 18, 10, 28, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getShenGong(), '壬午');
    });

    it('身宫1', () => {
        const solar = Solar.fromYmdHms(1994, 12, 6, 2, 0, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getShenGong(), '丁丑');
    });

    it('身宫2', () => {
        const solar = Solar.fromYmdHms(1990, 12, 11, 6, 0, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getShenGong(), '庚辰');
    });

    it('身宫3', () => {
        const solar = Solar.fromYmdHms(1993, 5, 23, 4, 0, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        assert.strictEqual(eightChar.getShenGong(), '庚申');
    });

    it('16', () => {
        const solarList = Solar.fromBaZi('丙辰', '丁酉', '丙子', '甲午');
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1916-10-06 12:00:00', '1976-09-21 12:00:00']);
    });

    it('17', () => {
        const solarList = Solar.fromBaZi('己卯', '辛未', '甲戌', '壬申');
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1939-08-05 16:00:00', '1999-07-21 16:00:00']);
    });

    it('18', () => {
        const solarList = Solar.fromBaZi('庚子', '戊子', '己卯', '庚午');
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1901-01-01 12:00:00', '1960-12-17 12:00:00']);
    });

    it('19', () => {
        const solarList = Solar.fromBaZi('庚子', '癸未', '乙丑', '丁亥');
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1960-08-05 22:00:00', '2020-07-21 22:00:00']);
    });

    it('20', () => {
        const solarList = Solar.fromBaZi('癸卯', '甲寅', '甲寅', '甲子', 2, 1843);
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1843-02-09 00:00:00', '2023-02-25 00:00:00']);
    });

    it('21', () => {
        const solarList = Solar.fromBaZi('己亥', '丁丑', '壬寅', '戊申');
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1900-01-29 16:00:00', '1960-01-15 16:00:00']);
    });

    it('22', () => {
        const solarList = Solar.fromBaZi('己亥', '丙子', '癸酉', '庚申');
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1959-12-17 16:00:00']);
    });

    it('流月', () => {
        const solar = Solar.fromYmdHms(2023, 5, 3, 9, 0, 0);
        const lunar = solar.getLunar();
        const eightChar = lunar.getEightChar();
        const yun = eightChar.getYun(1);
        assert.strictEqual(yun.getDaYun()[0].getLiuNian()[0].getLiuYue()[0].getGanZhi(), '甲寅');
    });

    it('23', () => {
        const solarList = Solar.fromBaZi('丁丑', '癸卯', '癸丑', '辛酉');
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1937-03-27 18:00:00', '1997-03-12 18:00:00']);
    });

    it('24', () => {
        const solarList = Solar.fromBaZi('丁卯', '丁未', '甲申', '乙丑', 1, 1900);
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1987-08-03 02:00:00']);
    });

    it('25', () => {
        const solarList = Solar.fromBaZi('壬申','壬寅','庚辰','甲申', 1, 1801);
        const timeList: string[] = [];
        solarList.forEach(solar => {
            timeList.push(solar.toYmdHms());
        })
        assert.deepStrictEqual(timeList, ['1812-02-18 16:00:00', '1992-03-05 15:00:00']);
    });

    it('26', () => {
        const convert = (ganZhi: string, sect: number): string[] => {
            const parts = ganZhi.split(' ');
            return Solar.fromBaZi(parts[0], parts[1], parts[2], parts[3], sect, 2000).map(solar => solar.toYmdHms());
        };
        assert.deepStrictEqual(convert('乙未 戊寅 辛巳 戊子', 2), ['2015-03-06 00:00:00']);
        assert.deepStrictEqual(convert('乙未 庚辰 壬午 壬寅', 1), ['2015-05-06 03:00:00']);
        assert.deepStrictEqual(convert('乙未 庚辰 壬午 壬寅', 2), ['2015-05-06 03:00:00']);
        assert.deepStrictEqual(convert('乙未 辛巳 壬午 壬寅', 2), ['2015-05-06 04:00:00']);
    });
});
