function generateReport(student) {
  if (!student.name || !student.grades || student.grades.length === 0) {
    throw new Error("Schülerdaten unvollständig");
  }

  let sum = 0;
  for (const grade of student.grades) {
    sum += grade;
  }
  const average = sum / student.grades.length;

  let passed;
  if (average <= 4.0) {
    passed = true;
  } else {
    passed = false;
  }

  let bonus = Bonus(student, average);

  const finalGrade = Math.max(1.0, average - bonus);

  let comment = "";
  if (finalGrade <= 1.5) {
    comment = "Sehr gut";
  } else if (finalGrade <= 2.5) {
    comment = "Gut";
  } else if (finalGrade <= 3.5) {
    comment = "Befriedigend";
  } else if (finalGrade <= 4.0) {
    comment = "Ausreichend";
  } else {
    comment = "Nicht bestanden";
  }

  console.log(`Bericht für ${student.name}`);
  console.log(`Durchschnitt: ${average.toFixed(2)}`);
  console.log(`Endnote: ${finalGrade.toFixed(2)} (${comment})`);
  console.log(`Bestanden: ${passed ? "Ja" : "Nein"}`);

  return finalGrade;
}

function Bonus(student, average) {
    let bonus = 0;
    if (student.attendance > 90 && average <= 2.5) {
        bonus = 0.3;
    } else if (student.attendance > 80) {
        bonus = 0.1;
    }
    return bonus;
}
