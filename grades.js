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

let score;
console.log(score);
console.log(isValidScore(score));
score = 0;
console.log(score);
console.log(isValidScore(score));
score = 85;
console.log(score);
console.log(isValidScore(score));
score = -5;
console.log(score);
console.log(isValidScore(score));
score = 101;
console.log(score);
console.log(isValidScore(score));
score = null;
console.log(score);
console.log(isValidScore(score));
score = '';
console.log(score);
console.log(isValidScore(score));

const A_SCORE = 90;
const B_SCORE = 75;
const C_SCORE = 60;
function getLetterGrade(score, passingScore = 50) {
    let result = 'Invalid';

    if(isValidScore(score)) {
        if(score >= A_SCORE) {
            result = 'A';
        }else if(score >= B_SCORE) {
            result = 'B';
        }else if(score >= C_SCORE) {
            result = 'C';
        }else if(score >= passingScore) {
            result = 'D';
        }else{
            result = 'F';
        }
    }

    return result;
}

let gradeLetter = getLetterGrade(92); // "A"
console.log(gradeLetter);
gradeLetter = getLetterGrade(58); // "D" (default passing = 50)
console.log(gradeLetter);
gradeLetter = getLetterGrade(58, 60); // "F" (custom passing = 60)
console.log(gradeLetter);
gradeLetter = getLetterGrade(110); // "Invalid"
console.log(gradeLetter);
gradeLetter = getLetterGrade(null); // "Invalid"
console.log(gradeLetter);
gradeLetter = getLetterGrade(''); // "Invalid"
console.log(gradeLetter);
gradeLetter = getLetterGrade(); // "Invalid"
console.log(gradeLetter);

const calculateAverage = (s1, s2, s3, s4 = 0, count = 3) => {
    let result = 0;
    if(count) {
        result = (s1 + s2 + s3 + s4) / count;
    }else{
        console.log('Warning: The "count" cannot be 0.');
    }
    return result;
}

const formScore = "85";
console.log(formScore == 85); // true
console.log(formScore === 85); // false
console.log(isValidScore(formScore)); // true

const EXAM = 0.6;
const HOMEWORK = 0.4;
const calculateWeightedScore = (exam, homework, bonus = 0) => {
    let result = exam * EXAM + homework * HOMEWORK + bonus;
    return result.toFixed(2);
}

let weightedScore = calculateWeightedScore(80, 90); // 0.6*80 + 0.4*90 + 0 = 84.00
console.log(weightedScore);
weightedScore = calculateWeightedScore(80, 90, 5); // 84 + 5 = 89.00
console.log(weightedScore);
weightedScore = calculateWeightedScore(55, 70, 0); // 0.6*55 + 0.4*70 = 61.00
console.log(weightedScore);

const SCORE = 60;
const ATTENDANCE = 75;
const isEligibleForRetake = (score, attendance) => {
    return score < SCORE && attendance >= ATTENDANCE;
}

let eligibleForRetake = isEligibleForRetake(45, 80); // true (failed, but attended enough)
console.log(eligibleForRetake);
eligibleForRetake = isEligibleForRetake(45, 60); // false (failed, but too many absences)
console.log(eligibleForRetake);
eligibleForRetake = isEligibleForRetake(75, 80); // false (passed — no retake needed)
console.log(eligibleForRetake);

const processScore = function(score, callback) {
    let result = null;
    if(isValidScore(score)) {
        result = callback(score);
    }else{
        console.log('Error: invalid score.');
    }
    return result;
}

// Test with different callbacks:
let result = processScore(78, getLetterGrade);
console.log(result);
// "B"
result = processScore(78, score => score >= 60 ? "Pass" : "Fail");
console.log(result);
// "Pass"
result = processScore(78, score => Math.round(score * 1.1));
console.log(result);
// 86 (10% bonus applied)
result = processScore(110, getLetterGrade);
console.log(result);
// Error: invalid score. → null

function applyToAll(s1, s2, s3, callback) {
    let result = processScore(s1, callback);
    console.log(result);
    result = processScore(s2, callback);
    console.log(result);
    result = processScore(s3, callback);
    console.log(result);
}

applyToAll(55, 72, 91, getLetterGrade);
// Score 55: D
// Score 72: C
// Score 91: A
applyToAll(55, 72, 91, score => score >= 60 ? "Pass" : "Fail");
// Score 55: Fail
// Score 72: Pass
// Score 91: Pass

function createTracker(subjectName, passingScore = 60) {
    let count = 0;
    let total = 0;
    let highest = 0;
    let lowest = 100;
    return function(score) {
         // 1. Validate score using isValidScore
        if(isValidScore(score)) {
            // 2. Update count, total, highest, lowest
            ++count;
            total += score;
            if(score > highest) {
                highest = score;
            }
            if(score < lowest) {
                lowest = score;
            }
            // 3. Print the summary line (see expected output below)
            // [Mathematics] #1 score: 78 avg: 78.00 high: 78 low: 78 → Pass
            const label = score >= passingScore ? 'Pass' : 'Fail';
            console.log(`[${subjectName}] #${count} score: ${score} avg: ${(total/count).toFixed(2)} high: ${highest} low: ${lowest} → ${label}`);
        }else{
            console.log(`[${subjectName}] Error: invalid score, not recorded.`);
        }
    };
}

const mathTracker = createTracker("Mathematics");
mathTracker(78);
// [Mathematics] #1 score: 78 avg: 78.00 high: 78 low: 78 → Pass
mathTracker(45);
// [Mathematics] #2 score: 45 avg: 61.50 high: 78 low: 45 → Fail
mathTracker(92);
// [Mathematics] #3 score: 92 avg: 71.67 high: 92 low: 45 → Pass
mathTracker(110);
// [Mathematics] Error: invalid score, not recorded.
// Each tracker is completely independent:
const englishTracker = createTracker("English", 55);
englishTracker(60);
// [English] #1 score: 60 avg: 60.00 high: 60 low: 60 → Pass

function printStudentReport(name, exam, homework, attendance, bonus) {
    console.log('====================================');
    console.log('Student: ' + name);
    console.log('------------------------------------')
    console.log(`Exam: ${exam} (weight: 60%)`);
    console.log(`Homework: ${homework} (weight: 40%)`);
    console.log(`Bonus: ${bonus} pts`);
    let finalScore = calculateWeightedScore(exam, homework, bonus);
    console.log(`Final score: ${finalScore}`);
    let gradeLetter = getLetterGrade(finalScore);
    console.log(`Grade: ${gradeLetter}`);
    console.log(`Attendance: ${attendance}%`);
    let retake = isEligibleForRetake(finalScore, attendance) ? 'Yes' : 'No';
    console.log(`Retake: ${retake}`);
    console.log('====================================');
}

printStudentReport("Petra Novak", 74, 88, 82, 3);
// ====================================
// Student: Petra Novak
// ------------------------------------
// Exam: 74 (weight: 60%)
// Homework: 88 (weight: 40%)
// Bonus: 3 pts
// Final score: 82.60
// Grade: B
// Attendance: 82%
// Retake: No
// ====================================