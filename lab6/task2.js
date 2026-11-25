const compose = (...fns) => {
    const errors = [];

    const f = x => {
        try {
            for (let i = fns.length - 1; i >= 0; i--) {
                x = fns[i](x);
            }
            return x;
        } catch (e) {
            for (const handler of errors) {
                handler(e);
            }
            return undefined;
        }
    };

    f.on = (event, handler) => {
        if (event === 'error') {
        errors.push(handler);
        }
    };

    return f;
};

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;
const f = compose(inc, twice, cube);

console.log(f(5));