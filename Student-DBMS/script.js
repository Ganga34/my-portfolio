let students = JSON.parse(localStorage.getItem('students') || '[]');

function addStudent(){
  let name=document.getElementById('name').value;
  let roll=document.getElementById('roll').value;
  let branch=document.getElementById('branch').value;
  let marks=document.getElementById('marks').value;
  if(name=="" || roll=="" || branch=="" || marks==""){alert("Please fill all boxes ra!");return;}
  students.push({name,roll,branch,marks});
  localStorage.setItem('students',JSON.stringify(students));
  document.getElementById('sqlBox').innerText = `SQL: INSERT INTO students VALUES ('${name}', '${roll}', '${branch}', ${marks})`;
  showAll();
  alert("Student Added!");
  document.getElementById('name').value="";document.getElementById('roll').value="";document.getElementById('branch').value="";document.getElementById('marks').value="";
}
function showAll(){
  let tbody=document.getElementById('tableBody');
  tbody.innerHTML="";
  students.forEach((s,i)=>{
    tbody.innerHTML+=`<tr><td>${s.name}</td><td>${s.roll}</td><td>${s.branch}</td><td>${s.marks}</td><td><button class="del-btn" onclick="deleteStudent(${i})">X</button></td></tr>`;
  });
  document.getElementById('sqlBox').innerText="SQL: SELECT * FROM students";
}
function searchStudent(){
  let q=document.getElementById('searchBox').value.toLowerCase();
  let tbody=document.getElementById('tableBody');
  tbody.innerHTML="";
  let filtered=students.filter(s=>s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q));
  filtered.forEach((s)=>{
    let idx=students.indexOf(s);
    tbody.innerHTML+=`<tr><td>${s.name}</td><td>${s.roll}</td><td>${s.branch}</td><td>${s.marks}</td><td><button class="del-btn" onclick="deleteStudent(${idx})">X</button></td></tr>`;
  });
  document.getElementById('sqlBox').innerText=`SQL: SELECT * FROM students WHERE name LIKE '%${q}%'`;
}
function deleteStudent(i){
  students.splice(i,1);
  localStorage.setItem('students',JSON.stringify(students));
  document.getElementById('sqlBox').innerText="SQL: DELETE FROM students WHERE roll = '"+i+"'";
  showAll();
}
showAll();