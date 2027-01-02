import {HolidayUtil} from '../lib';
import * as assert from 'assert';

describe('节假日', () => {
    it('test1', () => {
        assert.strictEqual(HolidayUtil.getHoliday('2020-01-01') + '', '2020-01-01 元旦节 2020-01-01');
        // 将2020-01-01修改为春节
        HolidayUtil.fix('202001011120200101');
        assert.strictEqual(HolidayUtil.getHoliday('2020-01-01') + '', '2020-01-01 春节 2020-01-01');

        // 追加2099-01-01为元旦节
        HolidayUtil.fix('209901010120990101');
        assert.strictEqual(HolidayUtil.getHoliday('2099-01-01') + '', '2099-01-01 元旦节 2099-01-01');

        // 将2020-01-01修改为春节，并追加2099-01-01为元旦节
        HolidayUtil.fix('202001011120200101209901010120990101');
        assert.strictEqual(HolidayUtil.getHoliday('2020-01-01') + '', '2020-01-01 春节 2020-01-01');
        assert.strictEqual(HolidayUtil.getHoliday('2099-01-01') + '', '2099-01-01 元旦节 2099-01-01');

        // 更改节假日名称
        let names = HolidayUtil.NAMES;
        names[0] = '元旦';
        names[1] = '大年初一';

        HolidayUtil.fix(names, '');
        assert.strictEqual(HolidayUtil.getHoliday('2020-01-01') + '', '2020-01-01 大年初一 2020-01-01');
        assert.strictEqual(HolidayUtil.getHoliday('2099-01-01') + '', '2099-01-01 元旦 2099-01-01');

        // 追加节假日名称和数据
        names = [];
        for (let i = 0, j = HolidayUtil.NAMES.length; i < j; i++) {
            names[i] = HolidayUtil.NAMES[i];
        }
        names[9] = '我的生日';
        names[10] = '结婚纪念日';
        names[11] = '她的生日';

        HolidayUtil.fix(names, '20210529912021052920211111:12021111120211201;120211201');
        assert.strictEqual(HolidayUtil.getHoliday('2021-05-29') + '', '2021-05-29 我的生日 2021-05-29');
        assert.strictEqual(HolidayUtil.getHoliday('2021-11-11') + '', '2021-11-11 结婚纪念日 2021-11-11');
        assert.strictEqual(HolidayUtil.getHoliday('2021-12-01') + '', '2021-12-01 她的生日 2021-12-01');
    });

    it('test2', () => {
        const holiday = HolidayUtil.getHoliday('2016-10-04');
        if(null==holiday){
            throw '2016-10-04';
        }
        assert.strictEqual(holiday.getTarget(), '2016-10-01');
    });

    it('test3', () => {
        let holiday = HolidayUtil.getHoliday('2010-01-01');
        if(null==holiday){
            throw '2010-01-01';
        }
        assert.strictEqual(holiday.getName(), '元旦');

        HolidayUtil.fix('20100101~000000000000000000000000000');
        holiday = HolidayUtil.getHoliday('2010-01-01');
        assert.strictEqual(holiday, null);
    });

    it('test4', () => {
        const holidays = HolidayUtil.getHolidaysByTarget('2024-01-01');
        const days: string[] = [];
        holidays.forEach(h => {
            days.push(h.getDay());
        })
        assert.deepStrictEqual(days, ['2023-12-30', '2023-12-31', '2024-01-01']);
    });

    it('2012年调休', () => {
        // 国办发明电〔2011〕45号：4月28日、9月29日上班，5月2日、10月8日为普通工作日
        assert.strictEqual(HolidayUtil.getHoliday(2012, 5, 2), null);
        assert.strictEqual(HolidayUtil.getHoliday(2012, 10, 8), null);
        assert.strictEqual(HolidayUtil.getHoliday(2012, 4, 28)?.isWork(), true);
        assert.strictEqual(HolidayUtil.getHoliday(2012, 9, 29)?.isWork(), true);
    });

    it('2013年调休', () => {
        // 国办发明电〔2012〕33号：4月7日、9月29日、10月12日上班
        const workdays = (target: string) => HolidayUtil.getHolidaysByTarget(target).filter(holiday => holiday.isWork()).map(holiday => holiday.getDay());
        assert.deepStrictEqual(workdays('2013-04-04'), ['2013-04-07']);
        assert.deepStrictEqual(workdays('2013-10-01'), ['2013-09-29', '2013-10-12']);
    });
});
