const contract = (fn, ...types) => {
    return (...args) => {

        if (args.length !== types.length - 1) {
            throw new TypeError('Wrong number of arguments');
        }

        for (let i = 0; i < args.length; i++) {
            if (typeof args[i] !== types[i].name.toLowerCase()) {
                throw new TypeError('Wrong argument type');
            }
        }

        const result = fn(...args);
        if (typeof result !== types[types.length - 1].name.toLowerCase()) {
            throw new TypeError('Wrong result type');
        }
        return result;
    };
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res = addNumbers(2, 3);
console.dir(res);