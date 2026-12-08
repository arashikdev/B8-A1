const multiplyValue = (firstNumber: number, secondNumber: number = 2): number => {
    return firstNumber * secondNumber;
};


const processInput = (value: string | number | boolean): string | number => {
    if (typeof value === "string") {
        return value.trim().toLowerCase();
    }
    else if (typeof value === "number") {
        return value * 10;
    }
    else {
        return value ? "Active" : "Inactive";
    }
}; 