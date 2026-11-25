const pipe = (...fns) => {
    for (const fn of fns) {
        if (typeof fn !== 'function') {
            throw new TypeError('Аргумент не є функцією');
        }
    }

    return x => {
        for (const fn of fns) {
            x = fn(x);
        }

        return x;
    };
};

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

const f = pipe(inc, twice, cube);
console.log(f(5));

const f1 = pipe(inc, inc);
console.log (f1(7));