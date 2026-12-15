let answer = prompt('რამდენამდე ვითამაშოთ? (1–100)');
let limit = Number(answer);

while (answer !== null && !(limit >= 1 && limit <= 100)) {
    answer = prompt('ჩაწერე რიცხვი 1-დან 100-მდე:');
    limit = Number(answer);
}

if (answer === null) {
    console.log('თამაში გაუქმდა');
    alert('თამაში გაუქმდა');
} else {
    let fizzCount = 0;
    let buzzCount = 0;
    let fizzBuzzCount = 0;

    for (let i = 1; i <= limit; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log('FizzBuzz');
            fizzBuzzCount++;
        } else if (i % 3 === 0) {
            console.log('Fizz');
            fizzCount++;
        } else if (i % 5 === 0) {
            console.log('Buzz');
            buzzCount++;
        } else {
            console.log(i);
        }
    }

    console.log(`Fizz: ${fizzCount}, Buzz: ${buzzCount}, FizzBuzz: ${fizzBuzzCount}`);

    const totalWords = fizzCount + buzzCount + fizzBuzzCount;
    alert(`თამაში დასრულდა: ${limit} რიცხვი, ${totalWords} სიტყვა`);
}