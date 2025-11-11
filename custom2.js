//html요소 가지고 오기
let user = document.querySelector("#user"),
  add = document.querySelector("#add"),
  taskBoard = document.querySelector("#taskBoard");
let taskList = []; //함수를 배열로 만듦

add.addEventListener("click", addTask);

function addTask() {
  //   console.log("클릭"); 함수 확인용

  let task = {
    id: randomId(), //순번
    taskContent: user.value, //입력한 내용
    isComplete: false, //task-done을 붙이기 위함
  };

  // let taskContent = user.value;
  //   console.log(taskContent);
  // //taskContent라는 변수에 담겨진 값을 taskList라는 배열에 넣는다는 의미

  taskList.push(task);
  //   console.log(taskList);
  render();
  user.value = ""; //할일 쓰고 +누르면 다시 빈칸 만듦
}

function render() {
  //   console.log("render");
  // //+누르면 render로 넘어오는지 확인
  console.log(taskList);
  let result = "";

  taskList.forEach((task) => {
    if (task.isComplete == true) {
      result +=
        //(result = result +) 누적함수. 동일한 의미
        `<div class="task">
             <div class="task-done">${task.taskContent}</div>
             <div>
               <button onclick="complete(${task.id})">check</button>
               <button onclick="deleteTask(${task.id})">delete</button>
             </div>
           </div>`;
      //``안에 써야 됨. 변수에 담지 않으면 에러 뜸
    } else {
      result +=
        //(result = result +) 누적함수. 동일한 의미
        `<div class="task">
             <div>${task.taskContent}</div>
             <div>
               <button onclick="complete(${task.id})">check</button>
               <button onclick="deleteTask(${task.id})">delete</button>
             </div>
           </div>`;
      //``안에 써야 됨. 변수에 담지 않으면 에러 뜸
    }
  });
  taskBoard.innerHTML = result;
  // taskBoard에 innerHTML를 이용해서 result를 넣어라
}

function complete(id) {
  console.log("complete");
  taskList.forEach((task) => {
    if (task.id == id) {
      // task.isComplete = true;
      task.isComplete = !task.isComplete;
    } //느낌표 !는 not을 의미함
  });
  render();
}

//check버튼을 클릭하면 모두 true로 변경됨
//그래서 날짜를 이용해서 index번호를 만들려고 함
//배열에 있는 index번호는 delete 하게 되면 번호가 바뀜. 따라서 고유번호가 필요해진 것 (시간은 매번 바뀌니까)

function randomId() {
  //   console.log(Date.now());
  return Date.now(); //현재날짜와 시간 값
}

function deleteTask(id) {
  // console.log("delete");
  // console.log(id);

  taskList = taskList.filter((task) => task.id != id);
  render();
}

/*오늘의 메모*/
// ✅ 메모 저장
function saveMemo() {
  const memo = document.getElementById("memoInput").value;
  if (!memo.trim()) return;

  // 기존 저장된 메모 불러오기
  let memoList = JSON.parse(localStorage.getItem("memoList")) || [];

  // 새 메모 추가
  memoList.push(memo);

  // 저장
  localStorage.setItem("memoList", JSON.stringify(memoList));

  document.getElementById("memoInput").value = "";
  loadMemo(); // 화면 갱신
}

// ✅ 메모 출력
function loadMemo() {
  const memoDisplay = document.getElementById("memoDisplay");
  memoDisplay.innerHTML = "";

  const memoList = JSON.parse(localStorage.getItem("memoList")) || [];

  memoList.forEach((memo, index) => {
    const div = document.createElement("div");
    div.className = "memo-item";
    div.innerHTML = `
      <span>${memo}</span>
      <button onclick="deleteMemo(${index})">삭제</button>
    `;
    memoDisplay.appendChild(div);
  });
}

// ✅ 개별 메모 삭제
function deleteMemo(index) {
  let memoList = JSON.parse(localStorage.getItem("memoList")) || [];

  memoList.splice(index, 1); // 해당 메모만 삭제

  localStorage.setItem("memoList", JSON.stringify(memoList));

  loadMemo(); // 화면 갱신
}

//✅ 페이지 로드시 메모 불러오기
window.onload = () => {
  loadMemo();
};
