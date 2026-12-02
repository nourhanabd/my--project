// 1. الكلاس وحارس الأمان (Encapsulation)
class Student {
  #grade1 = 0;
  #grade2 = 0;
  #grade3 = 0;
  #attendance = 0;

  constructor(name, g1, g2, g3, attendance) {
    this.name = name;
    this.grade1 = g1;
    this.grade2 = g2;
    this.grade3 = g3;
    this.attendance = attendance;
  }

  get grade1() {
    return this.#grade1;
  }

  set grade1(value) {
    if (value === "" || value === null || isNaN(value) || value < 0 || value > 100) {
      throw new Error("خطأ: درجة المادة الأولى يجب أن تكون بين 0 و 100 ولا تُترك فارغة");
    }
    this.#grade1 = Number(value);
  }

  get grade2() {
    return this.#grade2;
  }

  set grade2(value) {
    if (value === "" || value === null || isNaN(value) || value < 0 || value > 100) {
      throw new Error("خطأ: درجة المادة الثانية يجب أن تكون بين 0 و 100 ولا تُترك فارغة");
    }
    this.#grade2 = Number(value);
  }

  get grade3() {
    return this.#grade3;
  }

  set grade3(value) {
    if (value === "" || value === null || isNaN(value) || value < 0 || value > 100) {
      throw new Error("خطأ: درجة المادة الثالثة يجب أن تكون بين 0 و 100 ولا تُترك فارغة");
    }
    this.#grade3 = Number(value);
  }

  get attendance() {
    return this.#attendance;
  }

  set attendance(value) {
    if (value === "" || value === null || isNaN(value) || value < 0 || value > 100) {
      throw new Error("خطأ: نسبة الحضور يجب أن تكون بين 0 و 100 ولا تُترك فارغة");
    }
    this.#attendance = Number(value);
  }

  getAverage() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

// 2. سلة حفظ الطلاب
const studentsList = [];

// 3. الإمساك بعناصر الشاشة عبر DOM
const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1Input");
const grade2Input = document.getElementById("grade2Input");
const grade3Input = document.getElementById("grade3Input");
const attendanceInput = document.getElementById("attendanceInput");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");

// دالة مساعدة لعرض قائمة الطلاب على الشاشة
function renderStudentsList() {
  studentsListBox.innerHTML = studentsList
    .map((student) => `<p class="mb-1">• ${student.name} — المتوسط: ${student.getAverage().toFixed(2)}</p>`)
    .join("");
}

// 4. حدث زر إضافة طالب مع try / catch
addStudentBtn.onclick = function () {
  errorBox.innerText = "";

  try {
    const cleanName = studentNameInput.value.trim();
    if (cleanName === "") {
      throw new Error("خطأ: يرجى إدخال اسم الطالب");
    }

    const newStudent = new Student(
      cleanName,
      grade1Input.value.trim(),
      grade2Input.value.trim(),
      grade3Input.value.trim(),
      attendanceInput.value.trim()
    );

    studentsList.push(newStudent);
    renderStudentsList();

    // تفريغ الحقول بعد الإضافة الناجحة
    studentNameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.innerText = error.message;
  }
};

// 5. حدث زر تفعيل لجنة الرأفة (filter, map, reduce)
mercyBtn.onclick = function () {
  errorBox.innerText = "";

  // استخراج الطلاب الذين متوسطهم بين 40 و 49
  const strugglingStudents = studentsList.filter((student) => {
    const avg = student.getAverage();
    return avg >= 40 && avg <= 49;
  });

  // إضافة 5 درجات رأفة لمتوسط كل طالب متعثر
  const updatedStudents = strugglingStudents.map((student) => {
    return {
      name: student.name,
      newAverage: student.getAverage() + 5
    };
  });

  // جمع المتوسطات الجديدة وحساب المتوسط العام مع منع القسمة على صفر
  const totalNewAverage = updatedStudents.reduce((sum, item) => sum + item.newAverage, 0);
  let overallAverage = 0;

  if (updatedStudents.length > 0) {
    overallAverage = totalNewAverage / updatedStudents.length;
  }

  const namesText =
    updatedStudents.length > 0
      ? updatedStudents.map((item) => item.name).join("، ")
      : "لا يوجد";

  reportBox.innerHTML = `
    <p class="mb-2"><strong>عدد الطلاب المتعثرين:</strong> ${updatedStudents.length}</p>
    <p class="mb-2"><strong>أسماء الطلاب:</strong> ${namesText}</p>
    <p class="mb-0"><strong>المتوسط العام بعد الرأفة:</strong> ${overallAverage.toFixed(2)}</p>
  `;
};