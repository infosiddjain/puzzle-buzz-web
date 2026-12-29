// One typed-answer puzzle a day, on a four-week cycle. None of these are in the mobile app.

export type Puzzle = { q: string; answers: string[]; hint: string; why: string };

export const PUZZLES: Puzzle[] = [
  { q: "A clock takes 5 seconds to strike six. How many seconds does it take to strike twelve?", answers: ["11"], hint: "Count the gaps, not the strikes.", why: "Six strikes have 5 gaps of one second. Twelve strikes have 11." },
  { q: "Which five-letter word becomes shorter when you add two letters to it?", answers: ["short"], hint: "Read the question very literally.", why: "Add “er” to “short” and you get “shorter”." },
  { q: "A bat and a ball cost ₹110 together. The bat costs ₹100 more than the ball. How many rupees is the ball?", answers: ["5"], hint: "It isn’t 10. Check the difference.", why: "₹5 for the ball and ₹105 for the bat: ₹110 in all, ₹100 apart." },
  { q: "A snail climbs 3 metres each day and slips back 2 each night. On which day does it reach the top of a 10-metre well?", answers: ["8"], hint: "It doesn’t slip once it’s out.", why: "After 7 nights it is at 7 metres. On day 8 it climbs the last 3." },
  { q: "Which number, written in English, has its letters in alphabetical order?", answers: ["40", "forty"], hint: "It’s below one hundred.", why: "F, O, R, T, Y. It is the only one." },
  { q: "How many times is the digit 7 written in the numbers from 1 to 100?", answers: ["20"], hint: "Count the ones place and the tens place separately.", why: "Ten in the ones place (7, 17 … 97) and ten in the tens place (70 to 79)." },
  { q: "Lily pads double in area every day and cover a lake on day 48. On which day was it half covered?", answers: ["47"], hint: "Work backwards from the last day.", why: "If it doubles daily, it was half as big one day earlier." },
  { q: "Everyone in a room shakes hands once with everyone else. There are 28 handshakes. How many people are there?", answers: ["8"], hint: "Try small groups: 3 people make 3 handshakes.", why: "8 people × 7 others ÷ 2 = 28." },
  { q: "Rearrange the letters of LISTEN to make a word for what you should be while you do it.", answers: ["silent"], hint: "Shh.", why: "LISTEN and SILENT use the same six letters." },
  { q: "A drawer has 10 black and 10 white socks. In the dark, how many must you take to be sure of a matching pair?", answers: ["3"], hint: "What is the worst luck you could have?", why: "The first two might differ. The third must match one of them." },
  { q: "How many squares of any size are there in a 3 × 3 grid?", answers: ["14"], hint: "There are three different sizes.", why: "9 small, 4 medium and 1 large." },
  { q: "A father is 36 and his son is 6. In how many years will the father be exactly three times as old?", answers: ["9"], hint: "The age gap is always 30.", why: "In 9 years they are 45 and 15." },
  { q: "Each cut through a rope takes one minute. How many minutes to cut it into 10 pieces?", answers: ["9"], hint: "How many cuts make two pieces?", why: "Ten pieces need only 9 cuts." },
  { q: "What is the smaller angle, in degrees, between the hands of a clock at 3:30?", answers: ["75"], hint: "The hour hand has moved too.", why: "The minute hand is at 180° and the hour hand at 105°." },
  { q: "In a three-digit number, the tens digit is 5 more than the ones digit and the hundreds digit is 8 less than the tens. What is it?", answers: ["194"], hint: "Which tens digit leaves room to subtract 8 and stay above zero?", why: "The tens digit must be 9, so the hundreds is 1 and the ones is 4." },
  { q: "A cube is painted, then cut into 27 equal small cubes. How many have paint on exactly one face?", answers: ["6"], hint: "Look at the middle of each side.", why: "Only the centre cube of each of the 6 faces has one painted side." },
  { q: "32 players enter a knockout tournament. How many matches are needed to find the winner?", answers: ["31"], hint: "What happens to one player in every match?", why: "Each match removes one player, and 31 must go." },
  { q: "The day before yesterday was Thursday. What day is tomorrow?", answers: ["sunday", "sun"], hint: "Find today first.", why: "Today is Saturday, so tomorrow is Sunday." },
  { q: "What is the smallest number that every number from 1 to 10 divides exactly?", answers: ["2520"], hint: "Start with 5 × 7 × 8 × 9.", why: "8 × 9 × 5 × 7 = 2520 covers every factor needed." },
  { q: "Which English word for an accounts clerk has three double letters in a row?", answers: ["bookkeeper"], hint: "They keep the books.", why: "b-oo-kk-ee-per." },
  { q: "What do you get if you add every whole number from 1 to 100?", answers: ["5050"], hint: "Pair 1 with 100, 2 with 99, and so on.", why: "50 pairs that each make 101." },
  { q: "A 100-metre train goes through a 400-metre tunnel at 10 metres a second. How many seconds until all of it is out?", answers: ["50"], hint: "The back of the train has to leave too.", why: "The front travels 500 metres before the back is clear." },
  { q: "Two facing page numbers in a book add up to 97. What is the smaller one?", answers: ["48"], hint: "They are next to each other.", why: "48 + 49 = 97." },
  { q: "Which five-letter word sounds the same when you take away its last four letters?", answers: ["queue"], hint: "You stand in one.", why: "“Queue” and the letter Q sound alike." },
  { q: "Add up the first ten odd numbers. What do you get?", answers: ["100"], hint: "Try the first two, then the first three.", why: "The first n odd numbers always add to n × n." },
  { q: "How many diagonals does a hexagon have?", answers: ["9"], hint: "Each corner joins to three others that aren’t its neighbours.", why: "6 corners × 3 ÷ 2, because each line is counted twice." },
  { q: "A ₹100 item is cut by 20%, then raised by 20%. How many rupees is it now?", answers: ["96"], hint: "20% of what, the second time?", why: "It drops to ₹80, and 20% of 80 is 16." },
  { q: "You drive somewhere at 30 km/h and back on the same road at 60 km/h. What is your average speed in km/h?", answers: ["40"], hint: "You spend longer at the slower speed.", why: "For a 60 km road: 120 km in 3 hours." },
];

const DAY_MS = 86400000;

export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${`${d.getMonth() + 1}`.padStart(2, "0")}-${`${d.getDate()}`.padStart(2, "0")}`;
}

export function dayNumber(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / DAY_MS);
}

export function puzzleFor(key: string) {
  return PUZZLES[dayNumber(key) % PUZZLES.length];
}

export function isRight(puzzle: Puzzle, guess: string) {
  const clean = guess.toLowerCase().replace(/[₹°,.\s]/g, "");
  return puzzle.answers.includes(clean);
}
