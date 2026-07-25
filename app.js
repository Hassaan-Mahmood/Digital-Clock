// let hours = document.getElementById("hours");
// let minutes = document.getElementById("minutes");
// let seconds = document.getElementById("seconds");
// let date = document.getElementById("date");



// function time() {
//   let currentTime = new Date();
//   hours.innerHTML = currentTime.getHours();
//   minutes.innerHTML = currentTime.getMinutes();
//   seconds.innerHTML = currentTime.getSeconds();

// }

// time();
// setInterval(time, 1000);




// const date = new Date();

// const days = [
//   "Sunday",
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday",
//   "Saturday",
// ];

// const months = [
//   "January",
//   "February",
//   "March",
//   "April",
//   "May",
//   "June",
//   "July",
//   "August",
//   "September",
//   "October",
//   "November",
//   "December",
// ];



//   const dayName = days[date.getDay()];
//   const day = date.getDate();
//   const month = months[date.getMonth()];
//   const year = date.getFullYear();

//   date.innerHTML = `${dayName}, ${day} ${month} ${year}`;






    function digitalClock() {
        const now = new Date();

        // Time
        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();

        // AM / PM
        let ampm = hours >= 12 ? "PM" : "AM";

        // Convert to 12-hour format
        hours = hours % 12;
        hours = hours ? hours : 12;

        // Add leading zero
        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        // Display Time
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;
        document.getElementById("ampm").textContent = ampm;

        // Date
        const days = [
            "Sunday", "Monday", "Tuesday", "Wednesday",
            "Thursday", "Friday", "Saturday"
        ];

        const months = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        const dayName = days[now.getDay()];
        const date = now.getDate();
        const month = months[now.getMonth()];
        const year = now.getFullYear();

        document.getElementById("date").textContent =
            `${dayName}, ${date} ${month} ${year}`;
    }

    // Run immediately
    digitalClock();

    // Update every second
    setInterval(digitalClock, 1000);
