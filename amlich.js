/*
 * amlich.js - Vietnamese lunar calendar (Ã¢m lá»‹ch) conversion.
 * Astronomical method: lunar months start on the local day of the new moon;
 * month 11 contains the winter solstice; leap month is the first month of a
 * 13-month span (between two month-11s) that contains no major solar term.
 * Dependency-free, plain browser script. Exposes window.AmLich.
 * Intended range: 1900-2100.
 */
(function (root) {
  'use strict';

  var PI = Math.PI;
  var SYNODIC = 29.530588853;
  var DEFAULT_TZ = 7;

  function tzOf(tz) {
    return (tz === undefined || tz === null) ? DEFAULT_TZ : tz;
  }

  // Julian Day Number of a calendar date (Gregorian from 1582-10-15, Julian before).
  function jdFromDate(dd, mm, yy) {
    var a = Math.floor((14 - mm) / 12);
    var y = yy + 4800 - a;
    var m = mm + 12 * a - 3;
    var jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4);
    if (jd - 32083 < 2299161) return jd - 32083;
    return jd - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  }

  function jdToDate(jd) {
    var a, b, c;
    if (jd > 2299160) {
      a = jd + 32044;
      b = Math.floor((4 * a + 3) / 146097);
      c = a - Math.floor(146097 * b / 4);
    } else {
      b = 0;
      c = jd + 32082;
    }
    var d = Math.floor((4 * c + 3) / 1461);
    var e = c - Math.floor(1461 * d / 4);
    var m = Math.floor((5 * e + 2) / 153);
    return {
      day: e - Math.floor((153 * m + 2) / 5) + 1,
      month: m + 3 - 12 * Math.floor(m / 10),
      year: b * 100 + d - 4800 + Math.floor(m / 10)
    };
  }

  // Julian date (TT-corrected to UT) of the k-th new moon after 1900-01-01 (Meeus-style series).
  function newMoonJd(k) {
    var T = k / 1236.85;
    var T2 = T * T, T3 = T2 * T;
    var dr = PI / 180;
    var jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    var M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;       // sun mean anomaly
    var Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;     // moon mean anomaly
    var F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;      // moon argument of latitude
    var c1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    c1 = c1 - 0.4068 * Math.sin(Mp * dr) + 0.0161 * Math.sin(dr * 2 * Mp);
    c1 = c1 - 0.0004 * Math.sin(dr * 3 * Mp);
    c1 = c1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mp));
    c1 = c1 - 0.0074 * Math.sin(dr * (M - Mp)) + 0.0004 * Math.sin(dr * (2 * F + M));
    c1 = c1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mp));
    c1 = c1 + 0.0010 * Math.sin(dr * (2 * F - Mp)) + 0.0005 * Math.sin(dr * (2 * Mp + M));
    var deltat;
    if (T < -11) {
      deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
    } else {
      deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
    }
    return jd1 + c1 - deltat;
  }

  // Apparent solar longitude (radians, 0..2PI) at Julian date jdn (UT).
  function sunLongitude(jdn) {
    var T = (jdn - 2451545.0) / 36525;
    var T2 = T * T;
    var dr = PI / 180;
    var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    var L = (L0 + DL) * dr;
    L = L - PI * 2 * Math.floor(L / (PI * 2));
    return L;
  }

  // Local day (JDN) of the k-th new moon.
  function newMoonDay(k, tz) {
    return Math.floor(newMoonJd(k) + 0.5 + tz / 24);
  }

  // Index 0..11 of the 30-degree solar sector at local midnight starting day jdn.
  function sunSector(jdn, tz) {
    return Math.floor(sunLongitude(jdn - 0.5 - tz / 24) / PI * 6);
  }

  // JDN of the start of lunar month 11 (containing the winter solstice) of year yy.
  function month11Start(yy, tz) {
    var off = jdFromDate(31, 12, yy) - 2415021;
    var k = Math.floor(off / SYNODIC);
    var nm = newMoonDay(k, tz);
    if (sunSector(nm, tz) >= 9) nm = newMoonDay(k - 1, tz);
    return nm;
  }

  // Offset (in months, from month 11 starting at a11) of the leap month.
  function leapMonthOffset(a11, tz) {
    var k = Math.floor((a11 - 2415021.076998695) / SYNODIC + 0.5);
    var i = 1;
    var arc = sunSector(newMoonDay(k + i, tz), tz);
    var last;
    do {
      last = arc;
      i++;
      arc = sunSector(newMoonDay(k + i, tz), tz);
    } while (arc !== last && i < 14);
    return i - 1;
  }

  // Month number (1-12) repeated by the leap month at the given offset from month 11.
  function offsetToLeapMonth(off) {
    return ((off + 9) % 12) + 1;
  }

  // Month number (1-12) repeated by the leap month at the given offset from month 11.
  function offsetToLeapMonth(off) {
    return ((off + 9) % 12) + 1;
  }

  function solarToLunar(dd, mm, yy, tz) {
    tz = tzOf(tz);
    var dayNumber = jdFromDate(dd, mm, yy);
    var k = Math.floor((dayNumber - 2415021.076998695) / SYNODIC);
    // True new moons drift from the mean; pick the latest one on or before dayNumber.
    var monthStart = newMoonDay(k - 1, tz);
    for (var kk = k; kk <= k + 2; kk++) {
      var nmd = newMoonDay(kk, tz);
      if (nmd <= dayNumber) monthStart = nmd;
    }

    var a11 = month11Start(yy, tz);
    var b11 = a11;
    var lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = month11Start(yy - 1, tz);
    } else {
      lunarYear = yy + 1;
      b11 = month11Start(yy + 1, tz);
    }

    var lunarDay = dayNumber - monthStart + 1;
    var diff = Math.floor((monthStart - a11) / 29);
    var leap = false;
    var lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      var leapDiff = leapMonthOffset(a11, tz);
      if (diff >= leapDiff) {
        lunarMonth = diff + 10;
        if (diff === leapDiff) leap = true;
      }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return { day: lunarDay, month: lunarMonth, year: lunarYear, leap: leap };
  }

  // JDN of the first day of the given lunar month, or null if it does not exist.
  function lunarMonthStartJd(lunarMonth, lunarYear, leap, tz) {
    if (lunarMonth < 1 || lunarMonth > 12) return null;
    var a11, b11;
    if (lunarMonth < 11) {
      a11 = month11Start(lunarYear - 1, tz);
      b11 = month11Start(lunarYear, tz);
    } else {
      a11 = month11Start(lunarYear, tz);
      b11 = month11Start(lunarYear + 1, tz);
    }
    var k = Math.floor(0.5 + (a11 - 2415021.076998695) / SYNODIC);
    var off = lunarMonth - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      var leapOff = leapMonthOffset(a11, tz);
      var leapMonth = offsetToLeapMonth(leapOff);
      if (leap && lunarMonth !== leapMonth) return null;
      if (leap || off >= leapOff) off += 1;
    } else if (leap) {
      return null;
    }
    return newMoonDay(k + off, tz);
  }

  function lunarToSolar(lunarDay, lunarMonth, lunarYear, leap, tz) {
    tz = tzOf(tz);
    leap = !!leap;
    var start = lunarMonthStartJd(lunarMonth, lunarYear, leap, tz);
    if (start === null) return null;
    if (lunarDay < 1 || lunarDay > 30) return null;
    var len = daysInLunarMonth(lunarMonth, lunarYear, leap, tz);
    if (lunarDay > len) return null;
    return jdToDate(start + lunarDay - 1);
  }

  // Leap month number (1-12) of lunar year, or 0 if none.
  function leapMonthOfYear(lunarYear, tz) {
    tz = tzOf(tz);
    // A leap month of lunar year Y lies between month 11 of Y-1 and month 11 of Y,
    // except a leap 11/12 which follows month 11 of Y.
    var a11 = month11Start(lunarYear - 1, tz);
    var b11 = month11Start(lunarYear, tz);
    if (b11 - a11 > 365) {
      var lm = offsetToLeapMonth(leapMonthOffset(a11, tz));
      if (lm >= 1 && lm <= 10) return lm;
    }
    var c11 = month11Start(lunarYear + 1, tz);
    if (c11 - b11 > 365) {
      var lm2 = offsetToLeapMonth(leapMonthOffset(b11, tz));
      if (lm2 === 11 || lm2 === 12) return lm2;
    }
    return 0;
  }

  function daysInLunarMonth(lunarMonth, lunarYear, leap, tz) {
    tz = tzOf(tz);
    leap = !!leap;
    var start = lunarMonthStartJd(lunarMonth, lunarYear, leap, tz);
    if (start === null) return 0;
    var k = Math.floor(0.5 + (start - 2415021.076998695) / SYNODIC);
    for (var j = k; j <= k + 2; j++) {
      var nm = newMoonDay(j, tz);
      if (nm > start) return nm - start;
    }
    return 0;
  }

  root.AmLich = {
    solarToLunar: solarToLunar,
    lunarToSolar: lunarToSolar,
    leapMonthOfYear: leapMonthOfYear,
    daysInLunarMonth: daysInLunarMonth,
    jdFromDate: jdFromDate,
    jdToDate: jdToDate
  };
})(typeof window !== 'undefined' ? window : this);
