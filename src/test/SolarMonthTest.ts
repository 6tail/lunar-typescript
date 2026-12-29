import {SolarMonth} from '../lib';
import * as assert from 'assert';

describe('SolarMonth', () => {

    it('toString()', () => {
        const month = SolarMonth.fromYm(2019, 5);
        assert.strictEqual(month.toString(), '2019-5');
        assert.strictEqual(month.next(1).toString(), '2019-6');
    });

    it('toFullString()', () => {
        const month = SolarMonth.fromYm(2019, 5);
        assert.strictEqual(month.toFullString(), '2019年5月');
        assert.strictEqual(month.next(1).toFullString(), '2019年6月');
    });

    it('月末跨月时最后一周仍属于当月', () => {
        const weeks = SolarMonth.fromYm(2022, 7).getWeeks(0);
        const last = weeks[weeks.length - 1];
        assert.strictEqual(last.toString(), '2022.7.6');
        assert.strictEqual(last.getDaysInMonth().map(day => day.toYmd()).join(','), '2022-07-31');
        assert.strictEqual(last.getDays()[6].toYmd(), '2022-08-06');
    });

});
