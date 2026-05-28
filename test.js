const add=require("./app");
test('Adds 5 + 10 = 15', () => {

    expect(add(5, 10)).toBe(15);

});