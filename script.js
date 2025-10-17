let totalUsers = 0;
let currentGender = "";
let isLoading = false;

// Function Load More
function toggleButtonLoading(state) {
  if (state) {
    $("#spinner").removeClass("hidden");
    $("#loadText").text("Loading...");
    $("#loadMore").prop("disabled", true);
  } else {
    $("#spinner").addClass("hidden");
    $("#loadText").text("Load More");
    $("#loadMore").prop("disabled", false);
  }
}

function loadUsers(count = 8, gender = "") {
  if (isLoading) return;
  isLoading = true;
  toggleButtonLoading(true);

  // URL API randomuser
  let url = `https://randomuser.me/api/?results=${count}&inc=gender,name,email,picture,location`;
  // Jika ada filter gender
  if (gender) url += `&gender=${gender}`;

  $.ajax({
    url: url,
    dataType: "json",
    success: function (data) {
      let html = "";
      data.results.forEach((user) => {
        totalUsers++;
        html += `
                    <div class="bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition text-center animate-fadeIn">
                        <img src="${user.picture.large}"
                        alt="${user.name.first}"
                        class="w-24 h-24 rounded-full mx-auto mb-4 ring-4 ring-blue-900" />
                        <h3 class="text-lg font-semibold text-gray-100">${
                          user.name.first
                        } ${user.name.last}</h3>
                            <p class="text-gray-400 text-sm">${user.email}</p>
                            <p class="text-gray-500 text-sm">${
                              user.location.country
                            }</p>
                            <span class="inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${
                              user.gender === "male"
                                ? "bg-blue-900 text-blue-200"
                                : "bg-pink-900 text-pink-200"
                            }">
                      ${user.gender}
                      </span>
                      </div>
                      `;
      });
      $("#users").append(html); // Tampil di HTML by ID
      $("#count").text(totalUsers); // Jumlah user yang di generate
    },
    complete: function () {
      toggleButtonLoading(false);
      isLoading = false;
    },
  });
}

$(document).ready(function () {
  loadUsers(8); // Load pertama

  $("#loadMore").click(function () {
    loadUsers(8, currentGender); // Load More Button
  });

  $("#genderFilter").change(function () {
    currentGender = $(this).val();
    totalUsers = 0;
    $("#users").html("");
    loadUsers(8, currentGender); // Load sesuai gender
  });
});
