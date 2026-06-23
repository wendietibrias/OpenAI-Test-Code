const students = [
  { name: 'Ayu', score: 88 },
  { name: 'Budi', score: 52 },
  { name: 'Citra', score: 75 },
  { name: 'Dani', score: 45 },
  { name: 'Eka', score: 91 }
];

/**
 * a. Konversi nilai angka ke huruf
 */
function toLetterGrade(score) {
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 60) return 'C';
  if (score >= 50) return 'D';
  return 'E';
}

/**
 * b. Menambahkan field grade tanpa mengubah data asli
 */
function addGrades(students) {
  return students.map(student => ({
    ...student,
    grade: toLetterGrade(student.score)
  }));
}

/**
 * c. Mengambil daftar mahasiswa yang lulus
 */
function getPassedStudents(students) {
  return students.filter(student => student.score >= 60);
}

/**
 * d. Menghitung rata-rata nilai
 */
function calculateAverageScore(students) {
  const totalScore = students.reduce(
    (sum, student) => sum + student.score,
    0
  );

  return Number((totalScore / students.length).toFixed(2));
}

// ======================
// Hasil
// ======================

console.log(addGrades(students));

console.log(getPassedStudents(students));

console.log(calculateAverageScore(students));

module.exports = { addGrades,getPassedStudents,calculateAverageScore }