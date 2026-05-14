const cardContainer = document.getElementById("cardContainer");
const detailBox = document.getElementById("detailBox");

const addOneBtn = document.getElementById("addOneBtn");
const addFiveBtn = document.getElementById("addFiveBtn");
const refreshBtn = document.getElementById("refreshBtn");

const retryBtn = document.getElementById("retryBtn");

const loadingText = document.getElementById("loadingText");

const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const sortSelect = document.getElementById("sortSelect");

let users = [];

let lastFetchCount = 1;

// 렌더링

function renderCards(data){

  cardContainer.innerHTML = "";

  data.forEach((user)=>{

    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
      <img src="${user.picture.large}" />

      <div class="card-content">
        <h3>
          ${user.name.first} ${user.name.last}
        </h3>

        <p>${user.gender}</p>
        <p>${user.email}</p>
      </div>
    `;

    card.addEventListener("click",()=>{

      renderDetail(user);

    });

    cardContainer.appendChild(card);

  });

}

function renderDetail(user){

  detailBox.innerHTML = `
    <img src="${user.picture.large}" />

    <h3>
      ${user.name.first} ${user.name.last}
    </h3>

    <p>성별: ${user.gender}</p>

    <p>이메일: ${user.email}</p>

    <p>전화번호: ${user.phone}</p>

    <p>국가: ${user.location.country}</p>
  `;

}

  //  필터


function applyViewOptions(){

  let filtered = [...users];

  // 검색
  const keyword = searchInput.value.toLowerCase();

  filtered = filtered.filter((user)=>{

    const fullname =
      `${user.name.first} ${user.name.last}`
      .toLowerCase();

    return fullname.includes(keyword);

  });

  // 필터
  const gender = genderFilter.value;

  if(gender !== "all"){

    filtered = filtered.filter(
      (user)=>user.gender === gender
    );

  }

  // 정렬
  filtered.sort((a,b)=>{

    const nameA = a.name.first;
    const nameB = b.name.first;

    if(sortSelect.value === "asc"){

      return nameA.localeCompare(nameB);

    }else{

      return nameB.localeCompare(nameA);

    }

  });

  renderCards(filtered);

}

  //  API

async function fetchUsers(count){

  try{

    setLoading(true);

    lastFetchCount = count;

    const response =
      await fetch(
        `https://randomuser.me/api/?results=${count}`
      );

    if(!response.ok){

      throw new Error("API 실패");

    }

    const data = await response.json();

    users = [...users, ...data.results];

    applyViewOptions();

    retryBtn.style.display = "none";

  }catch(error){

    loadingText.innerText =
      "데이터 로드 실패";

    retryBtn.style.display = "inline-block";

  }finally{

    setLoading(false);

  }

}


  //  전체 새로고침


async function refreshUsers(){

  try{

    setLoading(true);

    const count = users.length || 1;

    const response =
      await fetch(
        `https://randomuser.me/api/?results=${count}`
      );

    const data = await response.json();

    users = data.results;

    applyViewOptions();

  }catch(error){

    loadingText.innerText =
      "새로고침 실패";

  }finally{

    setLoading(false);

  }

}


  //  상태


function setLoading(state){

  addOneBtn.disabled = state;
  addFiveBtn.disabled = state;
  refreshBtn.disabled = state;

  if(state){

    loadingText.innerText = "로딩중...";

  }else{

    loadingText.innerText = "";

  }

}


  //  이벤트

addOneBtn.addEventListener("click",()=>{

  fetchUsers(1);

});

addFiveBtn.addEventListener("click",()=>{

  fetchUsers(5);

});

refreshBtn.addEventListener("click",()=>{

  refreshUsers();

});

retryBtn.addEventListener("click",()=>{

  fetchUsers(lastFetchCount);

});

searchInput.addEventListener(
  "input",
  applyViewOptions
);

genderFilter.addEventListener(
  "change",
  applyViewOptions
);

sortSelect.addEventListener(
  "change",
  applyViewOptions
);

/* 초기 데이터 */

fetchUsers(5);