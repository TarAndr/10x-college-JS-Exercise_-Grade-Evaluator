function isValidScore(score) {
    let result = false;
    if((score || score === 0) && score >= 0 && score <= 100) {
        result = true;
    }else if(score) {
        result = false;
    }else{
        console.log('Warning: no score provided.');
    }
    return result;
}

// let score;
// console.log(score);
// console.log(isValidScore(score));
// score = 0;
// console.log(score);
// console.log(isValidScore(score));
// score = 85;
// console.log(score);
// console.log(isValidScore(score));
// score = -5;
// console.log(score);
// console.log(isValidScore(score));
// score = 101;
// console.log(score);
// console.log(isValidScore(score));
// score = null;
// console.log(score);
// console.log(isValidScore(score));
// score = '';
// console.log(score);
// console.log(isValidScore(score));
