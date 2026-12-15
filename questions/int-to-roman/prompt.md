Implement `intToRoman(num)` that converts an integer (1–3999) to a Roman numeral.

Values and their subtractive forms: `M`=1000, `CM`=900, `D`=500, `CD`=400, `C`=100, `XC`=90, `L`=50, `XL`=40, `X`=10, `IX`=9, `V`=5, `IV`=4, `I`=1.

```js
intToRoman(3)    // 'III'
intToRoman(4)    // 'IV'
intToRoman(58)   // 'LVIII'
intToRoman(1994) // 'MCMXCIV'
```

> Greedily subtract the largest value that fits, repeatedly.
