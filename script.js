let inputform = document.querySelector(".inputform");
let inputfield = document.querySelector(".inputfield");
let inputbtn = document.querySelector(".inputbutton");
let card = document.querySelector(".card");

function getProfileData(username) {
  return fetch(`https://api.github.com/users/${username}`).then((raw) => {
    if (!raw.ok) throw new Error("User not found!!"); // raw.ok is used as in raw object data if ok is true it shown required value is found
    return raw.json();
  });
}
function showError(message) {
  card.innerHTML = `
    <div class="text-center py-10">
      <h2 class="text-3xl font-bold text-red-500">${message}</h2>
    </div>
  `;
}

// function getRepos(username) {
//   return fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
//     .then((raw) => raw.json())
//     .then((raw) => {
//       //?sort=updated is used in api link to show firstly updated data
//       if (!raw.ok) throw new Error("Failed to fetch repos...");
//       return raw.json();
//     });
// }

function getRepos(username) {
  return fetch(
    `https://api.github.com/users/${username}/repos?sort=updated`,
  ).then((raw) => raw.json());
}

function decorateProfileData(details) {
  console.log(details);
  let maindata = `<div class="flex flex-col md:flex-row gap-8">
                <!-- Avatar -->

                <div class="flex justify-center">
                    <img src="${details.avatar_url}"
                        class="w-36 h-36 rounded-full border-4 border-blue-500 object-cover" />
                </div>

                <!-- Details -->

                <div class="flex-1">
                    <h2 class="text-4xl font-bold">${details.name ? details.name : "NA"}</h2>

                    <p class="text-slate-400 text-xl mt-1">@${details.login}</p>

                    <p class="text-slate-300 mt-5 leading-7">
                        ${details.bio ? details.bio : ""}
                    </p>

                    <!-- Stats -->

                    <div class="flex flex-wrap gap-8 mt-6">
                        <div>
                            <h3 class="font-bold text-lg">Public Repos</h3>

                            <p class="text-slate-300">${details.public_repos}</p>
                        </div>

                        <div>
                            <h3 class="font-bold text-lg">Followers</h3>

                            <p class="text-slate-300">${details.followers}</p>
                        </div>

                        <div>
                            <h3 class="font-bold text-lg">Following</h3>

                            <p class="text-slate-300">${details.following}</p>
                        </div>
                    </div>

                    <!-- Extra Info -->

                    <div class="mt-8 space-y-3">
                        <p>
                            <span class="font-semibold text-white"> 📍 Location: </span>

                            <span class="text-slate-300"> ${details.location ? details.location : "NA"} </span>
                        </p>

                        <p>
                            <span class="font-semibold text-white"> 🏢 Company: </span>

                            <span class="text-slate-300"> ${details.company ? details.company : "NA"} </span>
                        </p>

                        <p>
                            <span class="font-semibold text-white"> 🌐 Blog: </span>

                            <a href="${details.blog ? details.blog : "NA"}" target="_blank" class="text-blue-400 hover:underline">
                                ${details.blog ? details.blog : "NA"}
                            </a>
                        </p>
                    </div>
                </div>
            </div>`;

  card.innerHTML = maindata;
}

function decorateReposData(details) {
  let newArray = details;
  let itsdata = `
<h3 class="text-2xl font-bold mb-6 mt-10">Latest Repositories</h3>
<div class="grid md:grid-cols-2 gap-5">
`;
  newArray.forEach(function (repo, idx) {
    itsdata += `<div class="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-blue-500 transition duration-300">
    <div class="flex justify-between items-center">
        <h4 class="text-lg font-semibold text-blue-400">${repo.name}</h4>
        <span class="text-xs bg-slate-700 px-3 py-1 rounded-full">
            ${repo.private ? "Private" : "Public"}
        </span>
    </div>

    <p class="text-slate-400 text-sm mt-4 overflow-hidden max-h-10">
        ${repo.description ? repo.description : "NA"}
    </p>

    <a href="${repo.html_url}" target="_blank" class="inline-block mt-5 text-blue-400 hover:underline">
        View Repository →
    </a>
</div>`;
  });
  itsdata += `</div>`;
  card.innerHTML += itsdata;
}

inputform.addEventListener("submit", function (event) {
  event.preventDefault();

  let username = inputfield.value.trim();

  if (username.length > 0) {
    getProfileData(username)
      .then((data) => {
        decorateProfileData(data);

        return getRepos(username);
      })
      .then((data) => {
        decorateReposData(data);
      })
      .catch((err) => {
        showError(err.message);
      });
  }
});
